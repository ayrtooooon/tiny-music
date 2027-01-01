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
3. Busca componentes en `com.tinymusic.backend` y sus subpaquetes. Por eso Spring podrá descubrir un controlador en `com.tinymusic.backend.profile`.

Spring reúne esos componentes en el **contexto de aplicación**, donde crea y gestiona los objetos que usa el backend. En este proyecto, Java llama a `main` cuando se inicia el proceso. Una vez preparado el contexto y levantado el servidor, Spring puede atender solicitudes. [Documentación de `@SpringBootApplication`](https://docs.spring.io/spring-boot/reference/using/using-the-springbootapplication-annotation.html)

## 3. Del GET al método Java

Si ya sabés qué es un GET, acá nos interesa cómo se escribe en Java la parte que lo atiende, quién llama al método y cómo llega el resultado a la ficha de John Doe.

En Java escribimos un método que devuelve datos. En Spring le ponemos una anotación que asocia ese método con una solicitud HTTP. En el ejemplo, `@GetMapping(...)` describe qué solicitud activa el método y `public List<Album> topFour()` declara el método que se va a ejecutar.

### Ejemplo didáctico · Top 4 de John Doe

Este ejemplo adelanta la primera integración. La ruta es ilustrativa y el ejemplo usa dos discos para que se vea completa la relación entre el código y el JSON. El proyecto actual todavía usa el catálogo ficticio en [el frontend](../frontend/app/profile-music.tsx).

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
            new Album("Heaven or Las Vegas", "Cocteau Twins"),
            new Album("Dynamo", "Soda Stereo")
        );
    }

    public record Album(String title, String artist) {}
}
```

1. **`@RestController`** le dice a Spring que descubra esta clase como controlador y escriba lo que devuelven sus métodos en el cuerpo de la respuesta HTTP. Spring crea y gestiona el objeto controlador.
2. **`@GetMapping("/api/profiles/john-doe/top-4")`** asocia el GET de esa ruta con el método de abajo. Si cambiás el nombre Java de `topFour`, la ruta sigue definida por la anotación.
3. **`public List<Album> topFour()`** declara un método público que devuelve una lista de álbumes. `<Album>` indica el tipo de los elementos. Los paréntesis vacíos dicen que el método recibe cero parámetros. Spring llama al método sobre el objeto controlador que creó.
4. **`record Album(String title, String artist)`** define un tipo Java para transportar esos dos datos. Java genera el constructor y métodos para leerlos, como `title()` y `artist()`. Con `new Album(...)` creamos un objeto con los datos de un disco.
5. **`return List.of(...)`** devuelve a Spring la lista ordenada. Spring MVC la convierte a JSON para escribir la respuesta. El método trabaja con objetos Java y Spring se ocupa de la conversión.

[Respuesta HTTP en Spring MVC](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-methods/responsebody.html) · [Ejemplo oficial de una API REST en Spring](https://spring.io/guides/gs/rest-service/)

Si Next.js pide ese GET, el flujo del ejemplo es **solicitud HTTP → Spring encuentra la ruta → llama a `topFour()` → recibe la lista Java → responde con JSON**. Este sería el cuerpo de la respuesta.

```json
[
  {"title": "Heaven or Las Vegas", "artist": "Cocteau Twins"},
  {"title": "Dynamo", "artist": "Soda Stereo"}
]
```

Una forma de comprobar si entendiste la diferencia es preguntarte quién llama a cada método. **Java llama a `main` al arrancar. Spring llama a `topFour` cada vez que atiende un GET de esa ruta.**

## 4. Qué se puede comprobar hoy

Podés correr la prueba en PowerShell desde `backend/`.

```powershell
.\mvnw.cmd test
```

La prueba actual usa `@SpringBootTest` para cargar el contexto de Spring. Aunque el cuerpo de `contextLoads()` esté vacío, un error al preparar ese contexto hace fallar la prueba. En el repaso del proyecto pasó una prueba. Cuando implementemos el GET, vamos a comprobar también qué ruta responde, qué JSON devuelve y cómo recibe los datos la ficha. [BackendApplicationTests.java](../backend/src/test/java/com/tinymusic/backend/BackendApplicationTests.java)

## Cómo vamos a sumar conceptos

En cada tramo vamos a explicar los conceptos nuevos que aparezcan en el código. Para cada uno vamos a contar qué significa, cómo leerlo y para qué lo usamos en Tiny Music. Cuando sea posible, vamos a enlazar el código real y mostrar una forma de comprobar qué hace.

Si un concepto vuelve a aparecer con un uso nuevo, ampliamos el apunte anterior. Los ejemplos de funcionalidades futuras van marcados como didácticos.
