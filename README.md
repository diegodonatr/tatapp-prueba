## Tatapp

Este proyecto corresponde a un **API RESTful** desarrollada con **Nest JS**, la cual permite acceder a los servicios de datos disponibles de la aplicación Tatapp.

## Contenidos
1. [Requisitos Previos](#requisitos-previos)
2. [Instalación](#instalacion)
3. [Configuración](#configuracion)
4. [Ejecución - Desarrollo](#ejecucion-desarrollo)
5. [Ejecución - Producción](#ejecucion-produccion)
6. [Estructura del Proyecto](#estructura-del-proyecto)
7. [Documentación de la API](#documentacion-api)
8. [Flujo de Trabajo](#flujo-trabajo)
9. [Contacto](#contacto)


## Requisitos Previos

Para ejecutar el proyecto, asegúrate de contar con **Node JS** en al menos v22.

## Instalación

Para instalar y ejecutar el proyecto, sigue los siguientes pasos:

1. Clona el repositorio en tu computador

```bash
$ git clone https://github.com/bootcamp-uchile-2025/grupo-1-backend.git
```

2. Entra al directorio del repositorio clonado

```bash
$ cd grupo-1-backend
```

3. Instala las dependencias necesarias

```bash
$ npm install
```
¡Listo! El proyecto debería estar instalado en tu computador. Ahora se deben configurar algunas cosas.

## Configuración

1. Se deben completar las siguientes variables de entorno:
- PORT
- HOST
- NODE_ENV

2. Completar valores de estas variables de entorno en archivo .env:
- PORT: Indicar puerto, por ejemplo **4000**.
- HOST: Para ejecutar de forma local, indicar **localhost**
- NODE_ENV: De momento, el proyecto se encuentra en desarrollo, por lo que sólo se encuentra disponible el entorno **development**.

## Ejecución

Para ejeecutar el proyecto en modo desarrollo o producción (aún no disponible), se debe ejecutar los siguientes comandos:


```bash
# ENTORNO DESARROLLO
$ npm run start

# ENTORNO DESARROLLO - MODO DE OBSERVACIÓN
$ npm run start:dev

# ENTORNO DE PRODUCCIÓN (NO DISPONIBLE)
$ npm run start:prod
```

## Estructura del Proyecto

```bash
C:.
│   .env
│   .env.example
│   .gitignore
│   .prettierrc
│   eslint.config.mjs
│   nest-cli.json
│   package-lock.json
│   package.json
│   README.md
│   tsconfig.build.json
│   tsconfig.json
│
└───src
    │   main.ts
    │   app.module.ts
    │   app.controller.ts
    │   app.service.ts
    │
    ├───carrito-pedidos
    │   │   carrito-pedidos.controller.ts
    │   │   carrito-pedidos.module.ts
    │   │   carrito-pedidos.service.ts
    │   │   checkout.service.ts
    │   │   pedidos.service.ts
    │   │
    │   ├───dto
    │   └───entities
    │
    ├───equipo
    │   │   equipo.controller.ts
    │   │   equipo.module.ts
    │   │   equipo.service.ts
    │   │
    │   ├───dto
    │   ├───entities
    │   └───enum
    │
    ├───home
    │   │   home.controller.ts
    │   │   home.module.ts
    │   │   home.service.ts
    │   │
    │   ├───dto
    │   └───entities
    │
    ├───productos
    │   │   productos.controller.ts
    │   │   productos.module.ts
    │   │   productos.services.ts
    │   │   catalogo.service.ts
    │   │   categoria.service.ts
    │   │   mapa.service.ts
    │   │   publicacion.service.ts
    │   │   resenia.service.ts
    │   │
    │   ├───dto
    │   └───entities
    │
    ├───common
    │   ├───interceptors
    │   │       request-interceptor.interceptor.ts
    │   └───middleware
    │           tata.middleware.ts
    │
    └───shared
```
## Documentación de la API (Swagger)

Puedes acceder a la documentación de la API en Swagger una vez que inicies el servidor.

Los links de Swagger son:

- Módulo Home: http://localhost:4000/api/home
- Módulo Equipo: http://localhost:4000/api/equipo
- Módulo Productos: http://localhost:4000/api/productos
- Módulo Carrito: http://localhost:4000/api/carrito

Obs: Se asume PORT=4000 para este ejemplo.


## Flujo de trabajo para desarrollo

En este proyecto, seguimos un flujo de trabajo basado en ramas para el desarrollo de nuevas características y corrección de errores.

#### Branch Principal
La rama principal de este proyecto es main. Esta rama contiene la última versión estable del proyecto y no debe modificarse directamente.

#### Creación de Branches para Desarrollo
Cuando se desarrolla una nueva funcionalidad o se corrige un error, es necesario crear una rama específica para ello, derivada de main.

#### Integración a Producción
Una vez completados los cambios en tu rama, crea un Pull Request (PR) hacia la rama main para revisión. El PR debe contener una descripción clara de los cambios y cualquier
instrucción necesaria para probarlos.

## Contacto

Esta API fue desarrollada por el equipo Backend de la Célula Dante. En caso de cualquier duda, comentario o sugerencia, favor contactar a cualquiera de los integrantes del área Backend:

- Diego Donat (https://github.com/diegodonatr)
- Andrés Jara (https://github.com/vAndresJara)
- Valentina Villanueva (https://github.com/ValentinaConstanza)
- Ermin Volke (https://github.com/Ermin2025)