import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { UsuarioService } from './usuario.service';
import { ApiBadRequestResponse, ApiBody, ApiInternalServerErrorResponse, ApiOkResponse, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { UsuarioDto } from './dto/usuario.dto';
@ApiTags('Usuario')
@Controller('usuario')
export class UsuarioController {
  constructor(private readonly usuarioService: UsuarioService) {}

  @Get()
  @ApiOperation({summary: 'Obtener todos los usuarios'})
  @ApiOkResponse({description: 'Respuesta satisfactoria', isArray: true, type: UsuarioDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  getTodoElCatalogo(): UsuarioDto[] {
    return this.usuarioService.getAllUsuarios();
  }

  @Get('usuario/:usuarioId')
  @ApiOperation({summary: 'Encontrar un usuario según su ID'})
  @ApiParam({ name: 'usuarioId', type: 'number', description: 'id del usuario'})
  @ApiOkResponse({description: 'Respuesta satisfactoria', isArray: false, type: UsuarioDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'El id del usuario no es válido'})
  getUsuarioById(@Param('usuarioId', ParseIntPipe) usuarioId: number): UsuarioDto {
    return this.usuarioService.getUsuarioById(usuarioId);
  }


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