import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { EquipoModule } from './equipo/equipo.module';
import { ProductosModule } from './productos/productos.module';
import { CarritoPedidosModule } from './carrito-pedidos/carrito-pedidos.module';
import { HomeModule } from './home/home.module';
import { RequestInterceptorInterceptor } from './request-interceptor/request-interceptor.interceptor';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';
import { HttpExceptionFilter } from './http-exception/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalInterceptors(new RequestInterceptorInterceptor());

  // Interceptor global
  app.useGlobalInterceptors(new RequestInterceptorInterceptor());

  // Pipe global de validaciones
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  //  Filtro global de excepciones
  app.useGlobalFilters(new HttpExceptionFilter());

  // VARIABLES INICIALES
  const configService: ConfigService = app.get(ConfigService);
  const pkg = require('../package.json');

  //OBTENER AMBIENTE
  const environment = configService.get<string>('NODE_ENV');

  //OBTENER DATOS DESDE EL PACKAGE.JSON
  const nombreProyecto = pkg.name;
  const descripcionProyecto = pkg.description;
  const versionProyecto = pkg.version;
  const conctactoProyectoName = pkg.author.name;
  const contactoProyectoUrl = pkg.author.url;
  const contactoProyectoEmail = pkg.author.email;
  const licenciaProyecto = pkg.license;


  // MÓDULO EQUIPO
  const equipoConfig = new DocumentBuilder()
    .setTitle(`${nombreProyecto} - EQUIPO (${environment})`)
    .setDescription(descripcionProyecto)
    .setContact(conctactoProyectoName, contactoProyectoUrl, contactoProyectoEmail)
    .setVersion(versionProyecto)
    .setLicense(licenciaProyecto, '')
    .addTag('api-tatapp')
    .build();

  const equipoDocument = SwaggerModule.createDocument(app, equipoConfig, {
    include: [EquipoModule],
  });
  SwaggerModule.setup('api/equipo', app, equipoDocument);


  // MÓDULO PRODUCTOS
  const productosConfig = new DocumentBuilder()
    .setTitle(`${nombreProyecto} - PRODUCTOS (${environment})`)
    .setDescription(descripcionProyecto)
    .setContact(conctactoProyectoName, contactoProyectoUrl, contactoProyectoEmail)
    .setVersion(versionProyecto)
    .setLicense(licenciaProyecto, '')
    .addTag('api-tatapp')
    .build();

  const productosDocument = SwaggerModule.createDocument(app, productosConfig, {
    include: [ProductosModule],
  });
  SwaggerModule.setup('api/productos', app, productosDocument);


  // MÓDULO CARRITO
  const carritoConfig = new DocumentBuilder()
    .setTitle(`${nombreProyecto} - CARRITO (${environment})`)
    .setDescription(descripcionProyecto)
    .setContact(conctactoProyectoName, contactoProyectoUrl, contactoProyectoEmail)
    .setVersion(versionProyecto)
    .setLicense(licenciaProyecto, '')
    .addTag('api-tatapp')
    .build();

  const carritoDocument = SwaggerModule.createDocument(app, carritoConfig, {
    include: [CarritoPedidosModule],
  });
  SwaggerModule.setup('api/carrito', app, carritoDocument);


  // MÓDULO HOME
  const homeConfig = new DocumentBuilder()
    .setTitle(`${nombreProyecto} - HOME (${environment})`)
    .setDescription(descripcionProyecto)
    .setContact(conctactoProyectoName, contactoProyectoUrl, contactoProyectoEmail)
    .setVersion(versionProyecto)
    .setLicense(licenciaProyecto, '')
    .addTag('api-tatapp')
    .build();

  const homeDocument = SwaggerModule.createDocument(app, homeConfig, {
    include: [HomeModule],
  });
  SwaggerModule.setup('api/home', app, homeDocument);

  const port: number = configService.get<number>('PORT') || 3000;
  await app.listen(port);
}
bootstrap();