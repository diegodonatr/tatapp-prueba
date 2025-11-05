import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { EquipoModule } from './equipo/equipo.module';
import { RequestInterceptorInterceptor } from './request-interceptor/request-interceptor.interceptor';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';
import { HttpExceptionFilter } from './http-exception/http-exception.filter';
import { CatalogoModule } from './catalogo/catalogo.module';
import { UsuarioModule } from './usuario/usuario.module';
import { CarritoModule } from './carrito/carrito.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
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


  // MÓDULO CATÁLOGO
  const catalogoConfig = new DocumentBuilder()
    .setTitle(`${nombreProyecto} - CATÁLOGO (${environment})`)
    .setDescription(descripcionProyecto)
    .setContact(conctactoProyectoName, contactoProyectoUrl, contactoProyectoEmail)
    .setVersion(versionProyecto)
    .setLicense(licenciaProyecto, '')
    .addTag('api-tatapp')
    .build();

  const catalogoDocument = SwaggerModule.createDocument(app, catalogoConfig, {
    include: [CatalogoModule],
  });
  SwaggerModule.setup('api/catalogo', app, catalogoDocument);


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
    include: [CarritoModule],
  });
  SwaggerModule.setup('api/carrito', app, carritoDocument);


  // MÓDULO USUARIOS
  const usuarioConfig = new DocumentBuilder()
    .setTitle(`${nombreProyecto} - USUARIOS (${environment})`)
    .setDescription(descripcionProyecto)
    .setContact(conctactoProyectoName, contactoProyectoUrl, contactoProyectoEmail)
    .setVersion(versionProyecto)
    .setLicense(licenciaProyecto, '')
    .addTag('api-tatapp')
    .build();

  const usuarioDocument = SwaggerModule.createDocument(app, usuarioConfig, {
    include: [UsuarioModule],
  });
  SwaggerModule.setup('api/usuario', app, usuarioDocument);


  const port: number = configService.get<number>('PORT') || 3000;
  await app.listen(port, '0.0.0.0');
}
bootstrap();