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

Para ejecutar el proyecto, asegúrate de contar con **Node JS** en al menos v22, **Docker:** v20 o superior, **Docker Compose:** v1.29 o superior.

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

## Ejecución

Para ejecutar el proyecto en modo desarrollo o producción, se debe ejecutar los siguientes comandos:


```bash
# ENTORNO DESARROLLO
$ npm run start

# ENTORNO DESARROLLO - WATCH MODE
$ npm run start:dev

# ENTORNO DE PRODUCCIÓN
$ npm run start:prod
```
## Ambiente de servidor

Para ejecutar el proyecto en un ambiente de servidor AWS tipo EC2, se deben seguir las instrucciones disponibles en el siguiente archivo:

https://docs.google.com/document/d/1t8E7ecsaZYAu9VsBXEGj3-WHabGeICoJfajvIw8QTOc/edit?usp=drive_link

La API del proyecto Tatapp podrá ser consumida desde la ip pública http://3.139.90.244/ en el puerto 3000. Es decir, para entrar a la API se debe acceder a la siguiente url:

http://3.139.90.244:3000/api/{nombreModulo}

Donde nombreModulo corresponde al módulo al cual se desea ingresar.

Esta API se encuentra ejecutando en una máquina virtual AWS tipo EC2, desplegada en un contenedor de Docker, tal que su imagen se encuentra disponible en DockerHub en el siguiente enlace:

https://hub.docker.com/repository/docker/diegodonatr/tatapp-api/general


## Estructura del Proyecto

```bash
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
```
## Documentación de la API (Swagger)

Puedes acceder a la documentación de la API en Swagger una vez que inicies el servidor de forma local o también puedes acceder mediante la IP pública

Los links de Swagger en ambiente local son:

- Módulo Equipo: http://localhost:4000/api/equipo
- Módulo Catálogo: http://localhost:4000/api/catalogo
- Módulo Carrito: http://localhost:4000/api/carrito
- Módulo Usuarios: http://localhost:4000/api/usuario

Obs: Se asume PORT=4000 para este ejemplo.

Para acceder mediante la IP Pública (AWS - Docker), se puede consultar los siguientes links:

- Módulo Equipo: http://3.139.90.244:3000/api/equipo
- Módulo Catálogo: http://3.139.90.244:3000/api/catalogo
- Módulo Carrito: http://3.139.90.244:3000/api/carrito
- Módulo Usuarios: http://3.139.90.244:3000/api/usuario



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