# Tiny Music — Apuntes de aprendizaje de Java y Spring Boot

Estos apuntes acompañan la construcción del backend de Tiny Music. Vamos a sumar cada concepto nuevo de Java o Spring Boot cuando aparezca en el proyecto, empezando por cómo se ejecuta una clase Java y siguiendo con lo que haga falta para construir la ficha musical.

## 1. Qué hay hoy en el backend

| Pieza | Qué hace en Tiny Music | Dónde verla |
| --- | --- | --- |
| Java 25 | Es el lenguaje de las clases y los métodos del backend. El JDK incluye el compilador `javac` y la herramienta `java` que arranca la JVM para ejecutar la aplicación. | [pom.xml](../backend/pom.xml) |
| Maven | Lee el `pom.xml`, resuelve dependencias, compila y ejecuta las pruebas. El script `mvnw.cmd` usa la versión de Maven fijada por el proyecto. | [Configuración del wrapper](../backend/.mvn/wrapper/maven-wrapper.properties) |
| Spring Boot 4.2.1 | Arranca la aplicación y prepara sus componentes. El starter `spring-boot-starter-webmvc` aporta las dependencias para manejar solicitudes HTTP con Spring MVC. | [pom.xml](../backend/pom.xml) |
| Configuración | `spring.application.name=backend` le da un nombre a la aplicación. | [application.properties](../backend/src/main/resources/application.properties) |

## 2. Leer la clase que arranca todo

La primera línea del archivo, `package com.tinymusic.backend;`, ubica a la clase en un **paquete**, el espacio de nombres que usamos para organizar el código. Los `import` permiten escribir `SpringApplication` y `SpringBootApplication` usando sus nombres simples. Esas clases y anotaciones vienen de las dependencias que Maven resuelve. [BackendApplication.java](../backend/src/main/java/com/tinymusic/backend/BackendApplication.java)

Este es el método de arranque tal como está en el proyecto.

```java
public static void main(String[] args) {
    SpringApplication.run(BackendApplication.class, args);
}
```

| Parte | Cómo leerla |
| --- | --- |
| `public` | El método es accesible desde fuera de su clase. |
| `static` | El método pertenece a la clase. Se puede llamar sin crear antes un objeto de esa clase. |
| `void` | El método termina sin devolver un valor a quien lo llamó. Aun así, puede iniciar la aplicación o hacer otras tareas. |
| `main` | Es el nombre del método que Java usa como punto de entrada de esta aplicación. |
| `String[] args` | Declara un parámetro llamado `args`. Su tipo es un arreglo de textos que contiene los argumentos de arranque de la línea de comandos. |
| `{ ... }` | Delimita el cuerpo del método, es decir, qué se ejecuta cuando lo llaman. |

Cuando Java llama a `main`, la línea de adentro le entrega el arranque a Spring Boot. `BackendApplication.class` es una referencia a la clase que Spring va a usar como punto de partida. `args` le pasa los argumentos que recibió Java. [Declarar métodos en Java](https://dev.java/learn/language/oop/classes-objects/defining-methods/)

Una **clase** define un tipo y sus métodos. Un **objeto** es una instancia concreta de un tipo. Podés ver la diferencia con una lista de discos. `List.of("Dynamo", "Bloom")` llama a un método estático de `List` que crea una lista. Si guardás esa lista en una variable llamada `discos`, `discos.size()` es una llamada sobre ese objeto concreto y devuelve `2`.

### Qué hace la anotación de arriba

`@SpringBootApplication` le da instrucciones a Spring sobre la clase de arranque.

1. Usa esa clase como punto de partida para la configuración.
2. Activa la **configuración automática**. Spring Boot prepara componentes según las dependencias disponibles y la configuración del proyecto.
3. Busca componentes en `com.tinymusic.backend` y sus subpaquetes. Así descubre el controlador del Top 4 en `com.tinymusic.backend.profile`.

Spring reúne esos componentes en el **contexto de aplicación**, donde crea y gestiona los objetos que usa el backend. En este proyecto, Java llama a `main` cuando se inicia el proceso. Una vez preparado el contexto y levantado el servidor, Spring puede atender solicitudes. [Documentación de `@SpringBootApplication`](https://docs.spring.io/spring-boot/reference/using/using-the-springbootapplication-annotation.html)

## 3. Del GET al método Java

Si ya sabés qué es un GET, acá nos interesa cómo se escribe en Java la parte que lo atiende, quién llama al método y cómo llega el resultado a la ficha de John Doe.

En Java escribimos un método que devuelve datos. En Spring le ponemos una anotación que asocia ese método con una solicitud HTTP. En el controlador, `@GetMapping(...)` describe qué solicitud activa el método y `public List<Album> topFour()` declara el método que se va a ejecutar.

### El controlador del Top 4 de John Doe

El backend responde a `GET /api/profiles/john-doe/top-4` con cuatro discos de prueba. La ficha de Next.js usa esa respuesta para cargar su selección inicial. [DemoTopFourController.java](../backend/src/main/java/com/tinymusic/backend/profile/DemoTopFourController.java) · [Selección en el frontend](../frontend/app/profile-music.tsx)

La ruta es literal y corresponde a un único perfil de demostración. Next.js usa el `id` para relacionar cada disco recibido con el catálogo de prueba, incluso si cambia el texto que mostramos como título.

```java
package com.tinymusic.backend.profile;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DemoTopFourController {

    @GetMapping("/api/profiles/john-doe/top-4")
    public List<Album> topFour() {
        return List.of(
            new Album("heaven-or-las-vegas", "Heaven or Las Vegas", "Cocteau Twins"),
            new Album("dynamo", "Dynamo", "Soda Stereo"),
            new Album("loveless", "Loveless", "My Bloody Valentine"),
            new Album("bloom", "Bloom", "Beach House")
        );
    }

    public record Album(String id, String title, String artist) {}
}
```

1. **`@RestController`** le dice a Spring que descubra esta clase como controlador y escriba lo que devuelven sus métodos en el cuerpo de la respuesta HTTP. Spring crea y gestiona el objeto controlador.
2. **`@GetMapping("/api/profiles/john-doe/top-4")`** asocia el GET de esa ruta con el método de abajo. Si cambiás el nombre Java de `topFour`, la ruta sigue definida por la anotación.
3. **`public List<Album> topFour()`** declara un método público que devuelve una lista de álbumes. `<Album>` indica el tipo de los elementos. Los paréntesis vacíos dicen que el método recibe cero parámetros. Spring llama al método sobre el objeto controlador que creó.
4. **`record Album(String id, String title, String artist)`** define un tipo para llevar los tres datos de un disco. Java genera el **constructor**, que recibe esos valores al crear el objeto, y métodos para leerlos, como `id()` y `title()`. `new Album(...)` llama a ese constructor. El `record` vive dentro del controlador porque describe la forma de esta respuesta de prueba.
5. **`return List.of(...)`** devuelve a Spring la lista en el orden en que escribimos los discos. `List.of` crea una lista que no admite agregar, sacar ni reemplazar elementos. Spring MVC **serializa** cada objeto, es decir, lo convierte al texto JSON que va en la respuesta.

[Respuesta HTTP en Spring MVC](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-methods/responsebody.html) · [Ejemplo oficial de una API REST en Spring](https://spring.io/guides/gs/rest-service/)

Cuando un cliente pide ese GET, el recorrido es **solicitud HTTP → Spring encuentra la ruta → llama a `topFour()` → recibe la lista Java → responde con JSON**. La respuesta lleva el estado `200 OK`, el encabezado `Content-Type: application/json` y este cuerpo.

```json
[
  {"id": "heaven-or-las-vegas", "title": "Heaven or Las Vegas", "artist": "Cocteau Twins"},
  {"id": "dynamo", "title": "Dynamo", "artist": "Soda Stereo"},
  {"id": "loveless", "title": "Loveless", "artist": "My Bloody Valentine"},
  {"id": "bloom", "title": "Bloom", "artist": "Beach House"}
]
```

Una forma de comprobar si entendiste la diferencia es preguntarte quién llama a cada método. **Java llama a `main` al arrancar. Spring llama a `topFour` cada vez que atiende un GET de esa ruta.**

## 4. Cómo probamos el controlador

Podés correr las pruebas en PowerShell desde `backend/`.

```powershell
.\mvnw.cmd test
```

La prueba de arranque usa `@SpringBootTest` para cargar el contexto general de Spring. Aunque el cuerpo de `contextLoads()` esté vacío, un error al preparar ese contexto hace fallar la prueba. [BackendApplicationTests.java](../backend/src/test/java/com/tinymusic/backend/BackendApplicationTests.java)

La prueba nueva carga solo la parte web con `@WebMvcTest(DemoTopFourController.class)`. Usa **MockMvc** para pasar una solicitud por Spring MVC y comprobar la ruta, el `200 OK`, el tipo de contenido y los cuatro discos en orden. MockMvc llama al controlador real en un entorno de prueba, sin abrir un puerto. [DemoTopFourControllerTests.java](../backend/src/test/java/com/tinymusic/backend/profile/DemoTopFourControllerTests.java) · [Pruebas MVC en Spring Boot](https://docs.spring.io/spring-boot/reference/testing/spring-boot-applications.html)

- **`@Autowired` en el constructor.** Spring entrega el objeto `MockMvc` al crear la instancia de prueba. `this.mvc = mvc` guarda el parámetro `mvc` en el campo de esa instancia. `private` limita el acceso al campo y `final` permite asignar esa referencia una sola vez.
- **`import static`.** Permite escribir `get(...)`, `status()` y `content()` directamente en la prueba. Son métodos estáticos de las clases de utilidades de Spring Test.
- **`throws Exception`.** Le permite al método de prueba propagar una excepción que ocurra al simular la solicitud. JUnit registra una excepción inesperada como un fallo.
- **`"""` y `JsonCompareMode.STRICT`.** Las tres comillas delimitan un bloque de texto de Java que nos permite escribir el JSON en varias líneas. La comparación estricta comprueba los valores y el orden del arreglo, aunque cambien los espacios o los saltos de línea del JSON.

### Probarlo con el servidor levantado

En PowerShell, desde `backend/`, empaquetá el backend y arrancalo en tu máquina.

```powershell
.\mvnw.cmd -B -ntp package
java -jar .\target\backend-0.0.1-SNAPSHOT.jar --server.address=127.0.0.1
```

El primer comando compila, ejecuta las pruebas y genera un **JAR ejecutable**, el archivo que empaqueta la aplicación con lo necesario para arrancar. El segundo ejecuta ese JAR con Java. Desde otra terminal, pedí la ruta y mirá los encabezados y el cuerpo.

```powershell
curl.exe -i http://127.0.0.1:8080/api/profiles/john-doe/top-4
```

## 5. Cómo llega el GET a la ficha

Al abrir la ficha, el navegador le pide la página a Next.js. **El servidor de Next.js hace el GET a Spring Boot**, recibe el JSON y se lo pasa al componente interactivo como selección inicial. En Spring se ejecuta el mismo `topFour()` que probamos con `curl.exe`. [Página de la ficha](../frontend/app/page.tsx) · [Petición al backend](../frontend/app/top-four.ts) · [Selector de discos](../frontend/app/profile-music.tsx)

- **Cliente y servidor.** En esta solicitud, Next.js es el cliente HTTP y Spring Boot es el servidor. Como la llamada ocurre de servidor a servidor, el GET funciona sin configurar CORS para el navegador.
- **`async` y `await`.** La página espera el resultado de `fetch` antes de preparar la ficha. `response.ok` verifica el estado HTTP y `response.json()` interpreta el cuerpo. La función comprueba los campos, la cantidad de discos y sus identificadores antes de usar la respuesta.
- **`dynamic = "force-dynamic"` y `cache: "no-store"`.** La primera opción hace que Next.js renderice la ficha al recibir cada visita. La segunda indica que la petición al backend debe usar una respuesta nueva. Si la API devuelve otra selección, la ficha la muestra al recargar.
- **Estado inicial y estado de edición.** `initialTopFour` es el dato que recibe el componente de React para inicializar su estado. Desde ahí podés agregar o quitar discos en el navegador. Al recargar, la selección inicial vuelve a venir del backend. Si Spring devuelve una lista vacía, se muestra el Top 4 vacío. Si la solicitud falla, la ficha avisa que no pudo cargarlo.

Con el backend levantado según el paso anterior, corré `npm run dev` desde `frontend/` y abrí `http://localhost:3000`. Next.js usa `http://127.0.0.1:8080` como dirección predeterminada del backend. Si Spring arranca en otro puerto, configurá `TINY_MUSIC_BACKEND_URL` antes de iniciar Next.js. Esa variable se lee en el servidor de Next.js. [Peticiones desde componentes de servidor en Next.js](https://nextjs.org/docs/app/getting-started/fetching-data)

## Cómo vamos a sumar conceptos

En cada tramo vamos a explicar los conceptos nuevos que aparezcan en el código. Para cada uno vamos a contar qué significa, cómo leerlo y para qué lo usamos en Tiny Music. Cuando sea posible, vamos a enlazar el código real y mostrar una forma de comprobar qué hace.

Si un concepto vuelve a aparecer con un uso nuevo, ampliamos el apunte anterior. Los ejemplos de funcionalidades futuras van marcados como didácticos.
