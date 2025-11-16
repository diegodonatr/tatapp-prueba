import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, Query } from '@nestjs/common';
import { UsuarioService } from './usuario.service';
import { ApiBadRequestResponse, ApiBody, ApiInternalServerErrorResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { UsuarioDto } from './dto/usuario.dto';
import { TipoUsuario } from './enum/tipo-usuario.enum';
@ApiTags('Usuario')
@Controller('usuario')
export class UsuarioController {
  constructor(private readonly usuarioService: UsuarioService) {}

  @Get()
  @ApiOperation({summary: 'Obtener todos los usuarios'})
  @ApiOkResponse({description: 'Respuesta satisfactoria', isArray: true, type: UsuarioDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiNotFoundResponse({description: 'No se encontraron usuarios registrados'})
  getAllUsuarios(): UsuarioDto[] {
    return this.usuarioService.getAllUsuarios();
  }

  @Get(':usuarioId')
  @ApiOperation({summary: 'Encontrar un usuario según su ID'})
  @ApiParam({ name: 'usuarioId', type: 'number', description: 'id del usuario'})
  @ApiOkResponse({description: 'Respuesta satisfactoria', isArray: false, type: UsuarioDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'El id del usuario no es válido'})
  @ApiNotFoundResponse({description: 'Usuario no encontrado'})
  getUsuarioById(@Param('usuarioId', ParseIntPipe) usuarioId: number): UsuarioDto {
    return this.usuarioService.getUsuarioById(usuarioId);
  }


  @Post('crear')
  @ApiOperation({summary: 'Crear un nuevo usuario'})
  @ApiBody({ type: UsuarioDto, description: 'Objeto UsuarioDto para crear Usuario nuevo'})
  @ApiOkResponse({description: 'Respuesta satisfactoria', type: UsuarioDto})
  @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
  @ApiBadRequestResponse({description: 'Los datos ingresados no son válidos'})
  @ApiNotFoundResponse({description: 'Los datos ingresados no son validos'})
  agregarUsuario(@Body() nuevoUsuario: UsuarioDto): UsuarioDto {
    return this.usuarioService.crearNuevoUsuario(nuevoUsuario);
  }
  @Get('listado/filtrar') 
    @ApiOperation({summary: 'Filtrar usuarios por Tipo (cliente, proveedor, admin)'})
    @ApiQuery({ 
        name: 'tipo', 
        type: 'string', 
        description: 'Tipo de usuario para filtrar',
        enum: TipoUsuario, 
    })
    @ApiOkResponse({description: 'Respuesta satisfactoria', isArray: true, type: UsuarioDto})
    @ApiInternalServerErrorResponse({description: 'Error inesperado del servidor'})
    @ApiBadRequestResponse({description: 'El tipo de usuario ingresado no es válido'})
    @ApiNotFoundResponse({description: 'No se encontraron usuarios para el tipo especificado'})
    filtrarUsuariosPorTipo(@Query('tipo') tipo: TipoUsuario): UsuarioDto[] {
        return this.usuarioService.filtrarUsuarioPorTipo(tipo);
    }
}