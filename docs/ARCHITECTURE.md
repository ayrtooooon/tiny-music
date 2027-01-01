# Tiny Music — Arquitectura técnica

El stack y el enfoque general están acordados. La arquitectura del MVP traduce el alcance de [Producto](PRODUCT.md) a responsabilidades y restricciones de datos. Los contratos REST y el esquema todavía se van a diseñar.

## Contexto técnico

Stack seleccionado:
- Next.js, TypeScript y Tailwind CSS.
- Java 25 LTS, Spring Boot, Maven.
- PostgreSQL, Spring Data JPA/Hibernate y Flyway.
- Docker y GitHub Actions; AWS como objetivo de aprendizaje futuro.

El monorepo tendrá frontend y backend independientes, con API REST y backend monolítico modular por funcionalidad. El repositorio contiene el esqueleto de Spring Boot en `backend/`. El frontend y la integración con PostgreSQL y Flyway están pendientes.

## Organización propuesta del repositorio

```text
tiny-music/
  README.md
  docs/
    AGENTS.md
  frontend/   # Next.js / TypeScript / Tailwind
  backend/    # Java / Spring Boot / Maven
```

No crear estos directorios automáticamente sin comprobar el repositorio. Los nombres son una propuesta organizativa.

## Responsabilidades para el MVP

- Identidad y autenticación gestionan registro, sesión y acceso de edición por propietario.
- El perfil guarda identidad visible, estado de publicación, Top 4 ordenado, clase y paleta elegidas, perk redactado y recomendación con su texto. Las lecturas públicas usan la ficha publicada.
- El catálogo aísla MusicBrainz detrás de un adaptador. La búsqueda usa título y artista. La identidad del álbum usa el MBID del grupo de lanzamiento.
- La comparación obtiene dos perfiles publicados e identifica coincidencias por el MBID de cada álbum. El frontend presenta las selecciones, los temas visuales y la autoría de las recomendaciones. Los dos perfiles pueden compararse mediante sus referencias públicas, sin un vínculo de amistad guardado.

Estos límites orientan el diseño de funcionalidades. La organización definitiva de los paquetes se define al acordar los contratos.

## Persistencia y API (propuesta)

Usar PostgreSQL, JPA/Hibernate y migraciones versionadas con Flyway. Identificar usuarios mediante identificadores internos y conservar una referencia pública para cada perfil. El Top 4 admite hasta cuatro MBID distintos y la recomendación debe referenciar un álbum de esa selección. Quitar un álbum recomendado limpia la referencia y su texto como parte de la misma actualización. Una ficha despublicada deja de estar disponible para visitas y comparaciones.

El backend valida las opciones de clase y paleta del catálogo inicial. El frontend aplica los colores de la paleta elegida. El perfil muestra las palabras que escribió su dueño para el perk y la recomendación. El estado de la búsqueda y la ausencia de portada se pueden mostrar de forma independiente. Los detalles de autenticación, rutas, manejo de errores y persistencia del catálogo quedan para el diseño de cada funcionalidad.

## Prueba de cobertura de MusicBrainz

Se revisaron 30 grupos de lanzamiento con metadatos de género en todos los casos. Se verificaron 29 por la API y uno en la página pública de etiquetas. Quince tenían etiquetas adicionales a los géneros. Con el vocabulario exploratorio de Tiny Music, hubo coincidencias directas en 14 álbumes y coincidencias solo a nivel de artista en otros cuatro.

El respaldo por artista puede ocultar diferencias entre discos. Por ejemplo, *Dynamo* tiene la etiqueta shoegaze en su ficha y para *Canción animal* esa señal surgió del artista. La muestra exploratoria sirve para orientar decisiones y la búsqueda por API quedó pendiente de validación por respuestas 503. Para el MVP, usar el catálogo para identificar álbumes y mantener manuales la clase, el perk y la paleta. Antes de publicar, revisar condiciones de metadatos, portadas y límites del servicio.

## Exploración posterior · Afinidades, clases y perks

Las siguientes reglas son ideas de evolución para después del MVP. Las etiquetas de álbumes ofrecen evidencia para una sugerencia que la persona pueda aceptar o descartar.

### Fuente de datos

MusicBrainz proporciona metadatos de artistas, grupos de lanzamiento (álbumes, EP y sencillos), ediciones y grabaciones. Para una eventual clasificación, la unidad candidata es el **release-group**, que representa el álbum por encima de sus ediciones.

Consulta de detalle:

`GET /ws/2/release-group/{mbid}?inc=genres+tags+artist-credits&fmt=json`

Ejemplo: *Mezzanine*, de Massive Attack, presenta géneros como trip hop, electronic, downtempo, electronica y leftfield, y etiquetas comunitarias como atmospheric y anxious. Los campos concretos pueden variar y estar incompletos. El contador de etiquetas refleja votos comunitarios, no intensidad ni reproducciones.

Fuentes:
- [MusicBrainz API](https://musicbrainz.org/doc/MusicBrainz_API)
- [Ejemplos de respuestas](https://musicbrainz.org/doc/MusicBrainz_API/Examples)
- [Mezzanine](https://musicbrainz.org/release-group/6f9f6899-c0d3-311d-ae87-a10ae6bc53a9)
- [Licencias de datos](https://musicbrainz.org/doc/About/Data_License)
- [Límites de peticiones](https://musicbrainz.org/doc/MusicBrainz_API/Rate_Limiting)

Los géneros y tags comunitarios requieren atención especial por su licencia. El uso comercial de datos complementarios y del servicio web debe revisarse antes de monetizar. Respetar la cuota y el User-Agent identificativo.

### Procesamiento

1. Obtener álbumes por MBID al seleccionar elementos del catálogo.
2. Normalizar etiquetas: minúsculas, sinónimos y duplicados entre genres/tags.
3. Ignorar etiquetas irrelevantes; mantener una lista curada de correspondencias.
4. Usar tags del álbum como fuente principal y del artista como respaldo, indicando su menor precisión. No inventar atributos cuando falten datos.
5. Transformar los tags reconocidos en un vector de afinidades mediante reglas y pesos propios.
6. Combinar la colección y Top 4 sin contar un mismo álbum dos veces; se puede dar mayor peso al Top 4.
7. Determinar la clase a partir de afinidades predominantes y otorgar perks según reglas explicables.
8. Calcular buffs desde actividad propia o selección manual de rotación, con expiración si corresponde.

### Atributos candidatos

| Atributo | Ejemplos de tags asociados |
| --- | --- |
| Atmospheric | ambient, shoegaze, trip hop |
| Energetic | punk rock, hardcore, dance |
| Experimental | avant-garde, experimental rock, IDM |
| Heavy | metal, industrial rock, doom metal |
| Groovy | funk, disco, soul |
| Melodic | dream pop, indie pop, power pop |

Las asociaciones anteriores son decisiones editoriales de Tiny Music, no mediciones acústicas ni inferencias de personalidad.

### Reglas de cálculo (propuesta para validar)

- Cada álbum aporta un vector normalizado para evitar que uno con más tags domine por cantidad.
- Para cada atributo, sumar los aportes ponderados de los álbumes con información; dividir por el peso total de álbumes clasificados cuando se necesite comparar afinidades.
- El Top 4 podría recibir un peso mayor que el resto. No usar los votos de MusicBrainz como medida de popularidad de una canción ni como escala acústica.
- Si hay poca cobertura o empate, mostrar una clase provisional o dejar que el usuario elija. Mostrar las evidencias de cada perk.
- Classes: identidad predominante. Perks: gustos o hechos de curaduría. Buffs: estados recientes/temporales. Sin ranking de calidad del gusto.

Ejemplos de clases: Atmosphere Weaver, Sound Alchemist, Groove Hunter. Ejemplos de perks: Analog Soul (décadas), Genre Bender (diversidad), Mixtape Maker (actividad). Ejemplos de buffs: On Rotation, New Discovery. Todos son nombres y criterios de exploración.

### Diseño backend preliminar

MusicBrainz → Catalog Service (adaptador, normalización, datos permitidos) → Collection Service → Affinity Engine → Class & Perk Engine → Profile API.

Probar el motor con fixtures y tests unitarios de Java sin depender de la disponibilidad de la API externa. Recalcular al cambiar la colección, Top 4 o la versión de las reglas. Mantener la lógica de clasificación en el backend; el frontend representa resultados y explicaciones.

## Pruebas y calidad

- Verificar autorización de edición, publicación, acceso público y retiro de una ficha despublicada de la comparación.
- Probar el límite y orden del Top 4, la relación con la recomendación y su eliminación si se quita el disco.
- Validar la comparación con y sin álbumes compartidos y con recomendaciones opcionales.
- Validar el catálogo ante respuestas incompletas y errores externos. Probar migraciones en una base limpia.
- Usar Docker y GitHub Actions para entorno reproducible y verificaciones cuando la etapa lo requiera.
