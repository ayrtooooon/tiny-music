# Instrucciones del proyecto Tiny Music

## Contexto obligatorio

Antes de planificar o implementar, leer README.md y los documentos en docs/ relevantes para la solicitud: PRODUCT.md, DESIGN.md, ARCHITECTURE.md y ROADMAP.md. Revisar el repositorio real; no asumir que la documentación describe funcionalidades ya implementadas.

## Forma de trabajo

- Colaborar con Ayrton paso a paso, en español rioplatense, explicando las decisiones técnicas y su propósito.
- El proyecto debe servir también como aprendizaje y portfolio profesional.
- Actualizar los [apuntes de aprendizaje de Java y Spring Boot](BACKEND-GUIDE.md) cada vez que aparezca un concepto nuevo en el backend. Explicar qué significa, cómo se lee y para qué lo usamos en Tiny Music. Enlazar los archivos relevantes y marcar los ejemplos didácticos de funcionalidades futuras.
- Primero comprender y acordar la siguiente etapa. Proponer cambios, archivos afectados y criterio de aceptación antes de modificar archivos.
- No crear ramas, commits, pushes, despliegues ni inicializar proyectos sin autorización explícita. No modificar archivos del repositorio sin consultar, salvo autorización concreta para esa tarea.
- No incorporar funcionalidades, dependencias, servicios ni patrones arquitectónicos innecesarios; distinguir decisiones acordadas de ideas experimentales.
- No dar por ejecutadas pruebas o comandos que no se hayan ejecutado. Informar resultados, limitaciones y decisiones pendientes.
- Mantener documentación consistente con el código y con las decisiones confirmadas. No cambiar el stack sin discutirlo.

## Restricciones de producto

- Tiny Music es curaduría, identidad y descubrimiento, no streaming.
- No convertir gustos musicales en competencia ni asumir la personalidad, salud o emociones del usuario.
- Classes, Perks y Buffs deben ser explicables. No inventar afinidades si faltan datos.
- Priorizar una primera versión pequeña y útil, incluso sin una comunidad activa.
- Usar [Producto](PRODUCT.md) como referencia del MVP. Priorizar la ficha publicable, el Top 4, «Empezá por acá» y la comparación de perfiles. En esta versión, la persona elige su clase y su paleta y escribe su perk.
- Spotify y otros servicios de streaming no deben ser dependencias indispensables.

## Restricciones técnicas

- Next.js + TypeScript + Tailwind; Java 25 LTS + Spring Boot + Maven; PostgreSQL + JPA/Hibernate + Flyway.
- Monorepo con frontend/backend autónomos, backend monolito modular por funcionalidad, API REST.
- El backend posee la lógica de negocio y clasificación. El frontend presenta datos y explicaciones.
- Aislar MusicBrainz detrás de una integración propia y respetar licencias y límites. Si más adelante se implementa clasificación, probarla con fixtures locales.
- Mantener secretos fuera del repositorio. Verificar versiones, comandos y estructura real antes de proponerlos como definitivos.

## Restricciones visuales

- Estética original Retro Personal Web RPG: informática y web personal de los 90/2000.
- Botones y paneles cuadrados, sombras duras de dithering, gótica reservada al nombre de la clase y tipografía de escritorio legible para el resto de la ficha.
- Evitar glassmorphism, sombras suaves dominantes, pastillas y redondeo moderno indiscriminado.
- Accesibilidad, responsive y foco visible son requisitos, no adornos.
- No copiar literalmente las referencias visuales.

## Estado y siguiente paso

Consultar [Roadmap](ROADMAP.md). Hay una base de Spring Boot, una prueba exploratoria de MusicBrainz y bocetos de la ficha y la comparación. Antes de ejecutar una etapa, confirmar el estado local y acordar con Ayrton cuál abordar.
