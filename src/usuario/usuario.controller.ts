import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UsuarioService } from './usuario.service';
import { ApiBadRequestResponse, ApiBody, ApiInternalServerErrorResponse, ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { UsuarioDto } from './dto/usuario.dto';

@Controller('usuario')
export class UsuarioController {
  constructor(private readonly usuarioService: UsuarioService) {}

  @Post('crear')
  @ApiOperation({summary: 'Crear un nuevo usuario'})
  @ApiBody({ type: UsuarioDto, description: 'Objeto UsuarioDto para crear Usuario nuevo'})
  @ApiOkResponse({description: 'Respuesta satisfactoria', type: UsuarioDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'Los datos ingresados no son válidos'})
  agregarProducto(@Body() nuevoUsuario: UsuarioDto): UsuarioDto {
    return this.usuarioService.crearNuevoUsuario(nuevoUsuario);
  }
}