import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { EquipoModule } from './equipo/equipo.module';
import { ProductosModule } from './productos/productos.module';
import { UsuariosModule } from './usuarios/usuarios.module';
import { CarritoPedidosModule } from './carrito-pedidos/carrito-pedidos.module';
import { HomeModule } from './home/home.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // MÓDULO EQUIPO
  const equipoConfig = new DocumentBuilder()
  .setTitle('API Tatapp Módulo Equipo')
  .setDescription('API REST para aplicación Tatapp')
  .setVersion('1.0.0')
  .addTag('api-tatapp')
  .build();

  const equipoDocument = SwaggerModule.createDocument(app, equipoConfig, {
    include: [EquipoModule],
  });
  SwaggerModule.setup('api/equipo', app, equipoDocument);


  // MÓDULO PRODUCTOS
  const productosConfig = new DocumentBuilder()
  .setTitle('API Tatapp Módulo Productos')
  .setDescription('API REST para aplicación Tatapp')
  .setVersion('1.0.0')
  .addTag('api-tatapp')
  .build();

  const productosDocument = SwaggerModule.createDocument(app, productosConfig, {
    include: [ProductosModule],
  });
  SwaggerModule.setup('api/productos', app, productosDocument);


    // MÓDULO USUARIOS
  const usuariosConfig = new DocumentBuilder()
  .setTitle('API Tatapp Módulo Usuarios')
  .setDescription('API REST para aplicación Tatapp')
  .setVersion('1.0.0')
  .addTag('api-tatapp')
  .build();

  const usuariosDocument = SwaggerModule.createDocument(app, usuariosConfig, {
    include: [UsuariosModule],
  });
  SwaggerModule.setup('api/usuarios', app, usuariosDocument);


  // MÓDULO CARRITO
  const carritoConfig = new DocumentBuilder()
  .setTitle('API Tatapp Módulo Carrito')
  .setDescription('API REST para aplicación Tatapp')
  .setVersion('1.0.0')
  .addTag('api-tatapp')
  .build();

  const carritoDocument = SwaggerModule.createDocument(app, carritoConfig, {
    include: [CarritoPedidosModule],
  });
  SwaggerModule.setup('api/carrito', app, carritoDocument);


  // MÓDULO HOME
  const homeConfig = new DocumentBuilder()
  .setTitle('API Tatapp Módulo Home')
  .setDescription('API REST para aplicación Tatapp')
  .setVersion('1.0.0')
  .addTag('api-tatapp')
  .build();

  const homeDocument = SwaggerModule.createDocument(app, homeConfig, {
    include: [HomeModule],
  });
  SwaggerModule.setup('api/home', app, homeDocument);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();