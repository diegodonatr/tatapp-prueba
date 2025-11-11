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

```bash
# VARIABLES DE LA APLICACIÓN
# NODE_ENV=development o production
NODE_ENV=development
# Puerto interno del contenedor (debe coincidir con el main.ts)
PORT=3000

# VARIABLES DE LA BASE DE DATOS (MySQL)
# Usadas por docker-compose.yml y la API
DB_HOST=db
DB_PORT=3306
DB_NAME=tata_db
DB_USER=tata_user
DB_PASSWORD=tata_password
DB_ROOT_PASSWORD=root_secret

# Despliegue y Ejecución (Docker)
# Este es el método recomendado y el que se utiliza en el servidor EC2. Utiliza Docker Compose para levantar la API, la Base de Datos (db) y el gestor de migraciones (flyway).

1. #Para construir y levantar por primera vez:

$ docker-compose -f docker-compose.yml up -d --build

2. # Para detener la aplicación:

$ docker-compose -f docker-compose.yml down

3. # Para actualizar el servidor (después de subir nuevo código):

#Paso A: Detener los contenedores

$ docker-compose -f docker-compose.yml down

# Paso B: Instalar nuevas dependencias (SOLO si package.json cambió)

$ docker-compose -f docker-compose.yml run --rm api npm install

# Paso C: Levantar los servicios con el nuevo código

$ docker-compose -f docker-compose.yml up -d

# Migraciones (Flyway)
# El proyecto utiliza Flyway (en el servicio flyway de Docker Compose) para gestionar el esquema de la base de datos. Las migraciones (.sql) se encuentran en la carpeta /sql y se aplican automáticamente al ejecutar docker-compose up.

# Acceso al Servidor
# La API del proyecto Tatapp está desplegada en la IP pública http://3.139.90.244 en el puerto 3000. La documentación de Swagger se encuentra en:

http://3.139.90.244:3000/api/docs

# Instalación y Ejecución (Local)
# Sigue estos pasos para instalar y ejecutar el proyecto localmente sin Docker. (Requiere que tengas tu propia instancia de MySQL corriendo y configurada en tu .env).

1. # Clona el repositorio en tu computador

$ git clone [https://github.com/bootcamp-uchile-2025/grupo-1-backend.git](https://github.com/bootcamp-uchile-2025/grupo-1-backend.git)

2. # Entra al directorio del repositorio clonado

$ cd grupo-1-backend

3. # Instala las dependencias necesarias

$ npm install

4. Ejecuta la aplicación:

# ENTORNO DESARROLLO
$ npm run start

# ENTORNO DESARROLLO - WATCH MODE
$ npm run start:dev

# ENTORNO DE PRODUCCIÓN
$ npm run start:prod

Estructura del Proyecto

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

# Documentación de la API (Swagger)
# Puedes acceder a la documentación de la API en Swagger una vez que inicies el servidor.

# Ambiente Local (Docker o No-Docker): http://localhost:3000/api/docs

# Ambiente de Producción (AWS): http://3.139.90.244:3000/api/docs

# Flujo de trabajo para desarrollo
# En este proyecto, seguimos un flujo de trabajo basado en ramas para el desarrollo de nuevas características y corrección de errores.

# Branch Principal
# La rama principal de este proyecto es main. Esta rama contiene la última versión estable del proyecto y no debe modificarse directamente.

# Creación de Branches para Desarrollo
# Cuando se desarrolla una nueva funcionalidad o se corrige un error, es necesario crear una rama específica para ello, derivada de main.

# Integración a Producción
# Una vez completados los cambios en tu rama, crea un Pull Request (PR) hacia la rama main para revisión. El PR debe contener una descripción clara de los cambios y cualquier instrucción necesaria para probarlos.

# Contacto
# Esta API fue desarrollada por el equipo Backend de la Célula Dante. En caso de cualquier duda, comentario o sugerencia, favor contactar a cualquiera de los integrantes del área Backend:

Diego Donat (https://github.com/diegodonatr)

Andrés Jara (https://github.com/vAndresJara)

Valentina Villanueva (https://github.com/ValentinaConstanza)

Ermin Volke (https://github.com/Ermin2025)