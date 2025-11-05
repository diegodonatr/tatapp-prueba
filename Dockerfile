#Builder
FROM node:22 AS builder

# Directorio de trabajo
WORKDIR /app

COPY package*.json ./
COPY tsconfig*.json ./

# Instala dependencias
RUN npm install

# Copia todo el código fuente
COPY . .

# Compila el proyecto NestJS
RUN npm run build


# Etapa 2: Imagen de producción

FROM node:22-alpine AS runtime

WORKDIR /app

# Copia solo los artefactos de producción desde el builder
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist

# Expone el puerto de la aplicación
EXPOSE 3000

# Comando por defecto
CMD ["node", "dist/main.js"]
