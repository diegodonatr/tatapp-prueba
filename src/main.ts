import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { RequestInterceptorInterceptor } from './request-interceptor/request-interceptor.interceptor';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';
import { HttpExceptionFilter } from './http-exception/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.enableCors({
    origin: ['http://18.188.56.23', 
    'http://18.188.56.23:3000',
    'http://localhost:5173',
    'http://35.225.175.185:80',
    'http://35.225.175.185'],
    credentials: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  });

  app.useGlobalInterceptors(new RequestInterceptorInterceptor());
  app.useGlobalFilters(new HttpExceptionFilter());

  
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

  const configService: ConfigService = app.get(ConfigService);
  const port: number = configService.get<number>('PORT') || 3000;
  const pkg = require('../package.json');


  const environment = configService.get<string>('NODE_ENV');
  const nombreProyecto = pkg.name;
  const descripcionProyecto = pkg.description;
  const versionProyecto = pkg.version;
  const conctactoProyectoName = pkg.author.name;
  const contactoProyectoUrl = pkg.author.url;
  const contactoProyectoEmail = pkg.author.email;
  const licenciaProyecto = pkg.license;

  const swaggerConfig = new DocumentBuilder()
    .setTitle(`${nombreProyecto} - API Docs (${environment})`)
    .setDescription(descripcionProyecto)
    .setContact(
      conctactoProyectoName,
      contactoProyectoUrl,
      contactoProyectoEmail,
    )
    .setVersion(versionProyecto)
    .setLicense(licenciaProyecto, '')
    .addServer('http://18.188.56.23:3000')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  
  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: { persistAuthorization: true},
  });
  await app.listen(port, '0.0.0.0');
}
bootstrap();