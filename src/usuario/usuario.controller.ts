import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, Query, HttpCode, HttpStatus } from '@nestjs/common';
import { UsuarioService } from './usuario.service';
import { ApiBadRequestResponse, ApiBody, ApiCreatedResponse, ApiInternalServerErrorResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { UsuarioDto } from './dto/usuario.dto';
import { TipoUsuario } from './enum/tipo-usuario.enum';
@ApiTags('Usuario')
@Controller('usuario')
export class UsuarioController {
  constructor(private readonly usuarioService: UsuarioService) {}

  @Get()
  @ApiOperation({ summary: 'Obtener todos los usuarios' })
  @ApiOkResponse({ description: 'Respuesta satisfactoria', isArray: true, type: UsuarioDto })
  @ApiInternalServerErrorResponse({ description: 'Error inesperado del servidor' })
  getAllUsuarios(): UsuarioDto[] {
    return this.usuarioService.getAllUsuarios();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener usuario por id' })
  @ApiParam({ name: 'id', type: Number })
  @ApiOkResponse({ description: 'Usuario encontrado', type: UsuarioDto })
  @ApiNotFoundResponse({ description: 'Usuario no encontrado' })
  getUsuarioById(@Param('id', ParseIntPipe) id: number): UsuarioDto {
    return this.usuarioService.getUsuarioById(id);
  }

  @Get('filter/by-type')
  @ApiOperation({ summary: 'Filtrar usuarios por Tipo (cliente, proveedor, admin)' })
  @ApiQuery({
    name: 'tipo',
    type: 'string',
    description: 'Tipo de usuario para filtrar',
    enum: TipoUsuario,
  })
  @ApiOkResponse({ description: 'Respuesta satisfactoria', isArray: true, type: UsuarioDto })
  @ApiBadRequestResponse({ description: 'El tipo de usuario ingresado no es válido' })
  filtrarUsuariosPorTipo(@Query('tipo') tipo: TipoUsuario): UsuarioDto[] {
    return this.usuarioService.filtrarUsuarioPorTipo(tipo);
  }

  @Post()
  @ApiOperation({ summary: 'Crear nuevo usuario' })
  @ApiBody({ type: UsuarioDto })
  @ApiCreatedResponse({ description: 'Usuario creado', type: UsuarioDto })
  @ApiBadRequestResponse({ description: 'Error de validación o correo duplicado' })
  @HttpCode(HttpStatus.CREATED)
  crear(@Body() dto: UsuarioDto): UsuarioDto {
    return this.usuarioService.crearNuevoUsuario(dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar usuario' })
  @ApiParam({ name: 'id', type: Number })
  @ApiOkResponse({ description: 'Usuario actualizado', type: UsuarioDto })
  @ApiNotFoundResponse({ description: 'Usuario no encontrado' })
  actualizar(@Param('id', ParseIntPipe) id: number, @Body() cambios: Partial<UsuarioDto>): UsuarioDto {
    return this.usuarioService.actualizarUsuario(id, cambios);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar usuario' })
  @ApiParam({ name: 'id', type: Number })
  @ApiOkResponse({ description: 'Usuario eliminado' })
  @ApiNotFoundResponse({ description: 'Usuario no encontrado' })
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.usuarioService.eliminarUsuario(id);
  }
}