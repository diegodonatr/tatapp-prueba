import { Module } from '@nestjs/common';
import { ServicioService } from './servicio.service';
import { ServicioController } from './servicio.controller';
import { ProductoModule } from 'src/producto/producto.module'; // Para acceder a DTOs comunes

@Module({
    imports: [ProductoModule], // Importamos ProductoModule si necesitamos compartir DTOs como CategoriaDto
    controllers: [ServicioController],
    providers: [ServicioService],
})
export class ServicioModule {}