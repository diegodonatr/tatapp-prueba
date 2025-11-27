# Tatapp

Este proyecto corresponde a un **API RESTful** desarrollada con **Nest JS**, la cual permite acceder a los servicios de datos disponibles de la aplicación Tatapp.

## Contenidos
1. [Requisitos Previos](#requisitos-previos)
2. [Configuración](#configuracion)
3. [Despliegue y Ejecución (Docker)](#despliegue-y-ejecución-docker)
4. [Instalación y Ejecución (Local)](#instalación-y-ejecución-local)
5. [Estructura del Proyecto](#estructura-del-proyecto)
6. [Documentación de la API](#documentación-de-la-api-swagger)
7. [Flujo de Trabajo](#flujo-de-trabajo)
8. [Contacto](#contacto)

## Requisitos Previos

Para ejecutar el proyecto, asegúrate de contar con:
* **Node JS:** v22 o superior (para desarrollo local).
* **Docker:** v20 o superior.
* **Docker Compose:** v1.29 o superior.

## Configuración

1.  En la raíz del proyecto, crea un archivo llamado `.env`.
2.  Completa las siguientes variables de entorno. Son **cruciales** para que Docker Compose pueda levantar la base de datos y la API.

**Entorno de desarrollo (production)**
```bash
NODE_ENV=production
```
**Puerto**
```bash
PORT=3000
```

**Conexión con la base de datos MySQL**
```bash
DB_PORT=3306
DB_NAME=tatapp_prod
DB_USER=tatapp_user
DB_PASSWORD=1234
DB_HOST= db
DB_ROOT_PASSWORD=1234
DB_USER=tatapp_user
```

**Despliegue**

Para construir y levantar por primera vez:

```bash
docker-compose -f docker-compose.yml up -d --build
```

**Instalar dependencias**

```bash
$ docker-compose -f docker-compose.yml run --rm api npm install
```

**Acceso al servidor (Swagger)**

La API del proyecto Tatapp está desplegada en la IP pública http://3.139.90.244 en el puerto 3000. La documentación de Swagger se encuentra en:

http://3.139.90.244:3000/api/docs

**Instalación Local**

Sigue estos pasos para instalar y ejecutar el proyecto localmente sin Docker. (Requiere que tengas tu propia instancia de MySQL corriendo y configurada en tu .env).

>Clona el repositorio en tu computador

```bash
$ git clone [https://github.com/bootcamp-uchile-2025/grupo-1-backend.git](https://github.com/bootcamp-uchile-2025/grupo-1-backend.git)
```

>Entra al directorio del repositorio clonado

```bash
$ cd grupo-1-backend
```

>Instala las dependencias necesarias

```bash
$ npm install
```
>Ejecuta la aplicación:

```bash
$ npm run start:dev
```

**Estructura del Proyecto**

grupo-1-backend
├── src
│   ├── carrito
│   │   ├── dto
│   │   ├── entities
│   │   ├── carrito.controller.ts
│   │   ├── carrito.service.ts
│   │   └── carrito.module.ts
│
│   ├── producto
│   │   ├── dto
│   │   ├── entities
│   │   ├── producto.controller.ts
│   │   ├── producto.service.ts
│   │   └── producto.module.ts
│
│   ├── equipo
│   │   ├── dto
│   │   ├── entities
│   │   ├── enum
│   │   ├── equipo.controller.ts
│   │   ├── equipo.service.ts
│   │   └── equipo.module.ts
│
│   ├── usuario
│   │   ├── dto
│   │   ├── entities
│   │   ├── enum
│   │   ├── usuario.controller.ts
│   │   ├── usuario.service.ts
│   │   └── usuario.module.ts
│
│   ├── http-exception
│   ├── request-interceptor
│   ├── tata-middleware
│
│   ├── app.module.ts
│   └── main.ts
│
└── test

**Flujo de trabajo para desarrollo**

En este proyecto, seguimos un flujo de trabajo basado en ramas para el desarrollo de nuevas características y corrección de errores.

**Branch Principal**

La rama principal de este proyecto es main. Esta rama contiene la última versión estable del proyecto.


**Contacto**

Esta API fue desarrollada por el equipo Backend de la Célula Dante. En caso de cualquier duda, comentario o sugerencia, favor contactar a cualquiera de los integrantes del área Backend:

Diego Donat (https://github.com/diegodonatr)


Valentina Villanueva (https://github.com/ValentinaConstanza)

Ermin Volke (https://github.com/Ermin2025)