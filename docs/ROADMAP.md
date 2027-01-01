# Tiny Music — Roadmap

Orden de trabajo propuesto para entregar el recorrido de [Producto](PRODUCT.md) en etapas chicas.

## Estado conocido

- [x] Definir el alcance del MVP y seleccionar el stack.
- [x] Revisar el repositorio y confirmar que el backend tiene la base de Spring Boot.
- [x] Bocetar fichas de escritorio y móvil, probar tres familias de paletas y reservar la gótica para el nombre de la clase.
- [x] Bocetar la comparación entre Magui y Juli con un «Empezá por acá» de cada una.
- [x] Revisar la cobertura de metadatos de 30 álbumes de MusicBrainz. El resultado está en [Arquitectura](ARCHITECTURE.md).
- [x] Instalar y verificar Java en Windows según el registro del 28/12.

## Etapa 1 — Validar el recorrido

Mostrar la comparación a dos o tres amigos. Preguntar qué disco les dio curiosidad, qué recomiendan ellos y si entienden qué pertenece a cada perfil. Usar esas respuestas para ajustar el bloque «Empezá por acá». Verificar también la búsqueda por título y artista en MusicBrainz, que quedó pendiente por respuestas 503 en la prueba.

## Etapa 2 — Base técnica y primera ficha

Revisar la base de Spring Boot, acordar los contratos mínimos y preparar Next.js, PostgreSQL y Flyway. Armar un primer recorrido que permita iniciar sesión, guardar una ficha y verla en privado. Verificar que frontend y backend funcionen en local.

## Etapa 3 — Discos e identidad musical

Conectar la búsqueda de álbumes, guardar el Top 4 y editar su orden. Incorporar clase elegida, perk escrito y paletas prediseñadas. Agregar «Empezá por acá» con un álbum del Top 4 y una nota de recomendación.

## Etapa 4 — Publicar y comparar

Permitir publicar y despublicar la ficha. Abrir dos perfiles públicos en la misma vista, ver álbumes en común y encontrar el «Empezá por acá» de cada persona. Probar con selecciones incompletas, sin recomendaciones y sin coincidencias.

## Etapa 5 — Calidad y publicación

Verificar el recorrido completo en escritorio y móvil, la accesibilidad, los permisos de edición, las migraciones y el manejo de errores de catálogo. Confirmar condiciones de datos, portadas y fuente. Documentar la puesta en marcha y preparar la publicación del proyecto con autorización. AWS sigue como objetivo posterior de aprendizaje.

## Evolución posterior

Si el recorrido del MVP funciona, explorar colección ampliada, mixtapes, funciones sociales, buffs y sugerencias de clase o paleta con evidencia explicable.

## Decisiones pendientes

- Lista inicial de clases y valores definitivos de las tres paletas.
- Estrategia de autenticación, modelo de datos, contratos REST y despliegue.
- Cómo seleccionar el segundo perfil en la comparación y cómo mostrar portadas cuando falten.
- Qué motiva a volver a editar la ficha después de compartirla.

## Próximo acuerdo

Acordar con Ayrton la prueba del boceto y, antes de la primera implementación, qué entregará la primera ficha privada y cómo se va a verificar.
