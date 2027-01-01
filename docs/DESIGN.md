# Tiny Music — Dirección visual

## Dirección creativa acordada

### Estética informática de los años 90 y 2000

- Inspiración en aplicaciones de escritorio clásicas, la web personal de principios de los 2000, reproductores musicales y colecciones de CDs.
- Base neutra gris y oliva para la interfaz general. Cada ficha tiene su propia paleta dentro de los mismos paneles compactos.
- Identidad original: tomar referencias estéticas sin reproducir interfaces propietarias.
- Mantener legibilidad, accesibilidad y adaptación a pantallas móviles.

### Perfil como ficha de personaje de un RPG

La persona arma una **ficha de personaje musical**. La clase y el perk le ponen palabras a la selección. La paleta le da color a esa identidad. El Top 4 y «Empezá por acá» permiten ver de dónde viene cada elección y descubrir qué escuchar después.

## Guía estética — Retro Personal Web RPG

Los botones cuadrados, las sombras tramadas y la gótica en el nombre de la clase retoman la estética informática de los 90 y 2000. La captura de miserabledolly.net aporta referencias de paneles compactos, marcos grises, patrones repetitivos y ornamentos.

La dirección es una síntesis original de la web personal/indie de principios de los 2000, interfaces de escritorio antiguas y fichas de personaje de RPG. No reproducir la estructura exacta, banner, ornamentación, contenido ni marca de la referencia.

### Forma y controles

- Esquinas rectas (border-radius: 0) en botones, pestañas, tarjetas, inputs y marcos principales.
- Bordes finos visibles, generalmente de 1 px; paneles con doble borde o bisel discreto cuando indiquen profundidad.
- Botones compactos, etiquetas claras, estados hover/pressed/disabled/focus reconocibles. No usar pastillas ni tarjetas excesivamente redondeadas.
- Iconos sencillos, pixelados o geométricos de baja resolución visual, según el componente.
- Jerarquía de información por paneles y títulos, evitando bordes decorativos redundantes.

### Tipografía

- Primaria: una sans-serif legible de escritorio, de apariencia técnica (por ejemplo, Verdana, Tahoma o una alternativa disponible).
- Usar gótica exclusivamente para el nombre de la clase, tanto en la ficha pública como en la comparación. El boceto usa UnifrakturMaguntia. La licencia y la forma de servir la fuente se verifican antes de incorporarla.
- Monoespaciada: estadísticas, atributos, identificadores, fechas o detalles técnicos (por ejemplo, Courier New o una alternativa).
- No emplear blackletter en párrafos, controles largos ni información crítica. Confirmar tamaños y contraste con usuarios reales.

### Sombras y texturas

- Sustituir las sombras suaves modernas por patrones de píxeles discretos: dithering de 2×2 o 4×4 px, tramas ordenadas tipo Bayer y sombras desplazadas de borde duro.
- La sombra comienza junto al borde del elemento, usa uno o dos colores de la paleta y no necesita blur.
- Aplicar dithering en sombras de paneles, separadores o zonas ornamentales; evitar colocarlo debajo de texto pequeño.
- Fondos con patrones pequeños repetitivos y contraste bajo: puntos, cruces geométricas o grano pixelado.
- Evitar gradientes luminosos, glassmorphism y blur como lenguaje dominante. Un bisel de dos tonos puede expresar un control presionado.

### Base neutra y paletas de perfil

Estos valores siguen como referencia para la interfaz general. Los colores finales se validan al diseñar los componentes.

| Token | Color | Uso |
| --- | --- | --- |
| canvas | #C9C7BF | Fondo gris cálido |
| panel | #DDDAD2 | Superficies |
| border | #51534D | Marcos |
| ink | #242622 | Texto principal |
| olive | #747C59 | Acento |
| deep-olive | #34392F | Panel oscuro opcional |
| silver | #A5A59C | Bisel y sombra |
| muted-red | #814B4D | Acento alternativo |

El boceto ensayó tres familias. La persona elige una paleta prediseñada para su ficha según lo que quiere expresar con su selección.

| Familia | Color | Ejemplo del boceto |
| --- | --- | --- |
| Oscura | Carbón, ciruela y acentos malva | Nerea reúne a Joy Division y Bauhaus. |
| Rosa y roja | Rosa suave, rojo y borgoña | Magui junta a Cocteau Twins y Soda Stereo. |
| Multicolor | Violeta, verde, naranja y amarillo | Juli reúne discos de psicodelia de distintas épocas. |

Las asociaciones son ejemplos expresivos. Cada paleta necesita colores legibles para texto, paneles, bordes y estados de foco.

### Composición del perfil

- Mostrar nombre, avatar, bio y clase, con el perk y su motivo cuando estén configurados.
- Presentar el Top 4 con portadas cuadradas o marcadores y con el título y el artista siempre legibles.
- Dar a «Empezá por acá» una posición visible junto al Top 4. El bloque contiene el disco, el artista y la frase escrita por la persona.
- Conservar la jerarquía en escritorio y móvil. En pantallas angostas, usar una columna para la ficha y una grilla de dos por dos para el Top 4 completo.

### Comparar entre amigos

Cada ficha conserva su paleta y su clase. La comparación destaca los álbumes en común y muestra un «Empezá por acá» por perfil cuando está disponible. Identificar cada coincidencia con texto además de color. Mostrar el resto de ambas selecciones con el nombre y artista de cada disco.

Priorizar dos paneles contiguos mientras se puedan leer bien. Si el ancho obliga a apilarlos, mantener visible quién hizo cada recomendación y dejar el resumen de álbumes en común al comienzo. El boceto usa a Magui y Juli para probar la autoría de cada recomendación cuando ambas parten de *Dynamo*.

### Implementación visual futura

Construir un pequeño design system con tokens CSS (colores, bordes, tamaños, fuentes y dos patrones de dithering), componentes reutilizables y estados de accesibilidad. Tailwind puede consumir esos tokens; no imponer un estilo de componentes predeterminado que contradiga la estética.

El carácter retro debe convivir con navegación por teclado, foco visible, buen contraste, tamaños táctiles apropiados, textos legibles y respeto a preferencias de movimiento reducido. No añadir decoraciones o animaciones que reduzcan la usabilidad.

## Criterios para validar el prototipo

- En escritorio y móvil se identifican la persona, su clase, su Top 4 y su recomendación.
- Al comparar, se entiende qué disco comparten y quién recomienda cada escucha. La autoría y las coincidencias se identifican también por texto.
- Los controles son cuadrados, el dithering queda fuera del texto y la gótica aparece solo en el nombre de la clase. Los estados de foco son visibles en las tres paletas.
