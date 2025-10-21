import { Injectable } from '@nestjs/common';
import { Categoria } from './entities/categoria.entity';
import { TipoUsuario } from 'src/usuario/enum/tipo-usuario.enum';
import { CatalogoDto } from './dto/catalogo.dto';
import { CategoriaDto } from './dto/categoria.dto';
import { ReseniaDto } from './dto/resenia.dto';
import { UsuarioDto } from 'src/usuario/dto/usuario.dto';
import { UpdateItemCatalogoDto } from './dto/update.catalogo.dto';


@Injectable()
export class CatalogoService {
  private catalogo: CatalogoDto[] = [];
  private categorias: CategoriaDto[] = [];
  private resenias: ReseniaDto[] = [];
  private usuarios: UsuarioDto[] = [];

  constructor(){
    this.cargarCatalogoDummy();
  }

  cargarCatalogoDummy() {
    this.catalogo = [];
    this.categorias = [];
    this.resenias = [];
    this.usuarios = [];
    const dummyCategoriaDto1 = new CategoriaDto();
    dummyCategoriaDto1.nombre = 'Alimentos';
    dummyCategoriaDto1.activa = true;

    const dummyCategoriaDto2 = new CategoriaDto();
    dummyCategoriaDto2.nombre = 'Salud';
    dummyCategoriaDto2.activa = true;

    const dummyCategoriaDto3 = new CategoriaDto();
    dummyCategoriaDto3.nombre = 'Belleza';
    dummyCategoriaDto3.activa = true;

    this.categorias.push(dummyCategoriaDto1, dummyCategoriaDto2, dummyCategoriaDto3);


    const dummyUsuarioDto1 = new UsuarioDto();
    dummyUsuarioDto1.nombre = 'Diego';
    dummyUsuarioDto1.rut = '77777777-7';
    dummyUsuarioDto1.telefono = '987654321';
    dummyUsuarioDto1.correo = 'diego@donat.com';
    dummyUsuarioDto1.tipo = TipoUsuario.ADMIN;

    const dummyUsuarioDto2 = new UsuarioDto();
    dummyUsuarioDto2.nombre = 'Ermin';
    dummyUsuarioDto2.rut = '77777777-7';
    dummyUsuarioDto2.telefono = '987654321';
    dummyUsuarioDto2.correo = 'ermin@volke.com';
    dummyUsuarioDto2.tipo = TipoUsuario.CLIENTE;

    const dummyUsuarioDto3 = new UsuarioDto();
    dummyUsuarioDto3.nombre = 'Valentina';
    dummyUsuarioDto3.rut = '77777777-7';
    dummyUsuarioDto3.telefono = '987654321';
    dummyUsuarioDto3.correo = 'valentina@villanueva.com';
    dummyUsuarioDto3.tipo = TipoUsuario.PROVEEDOR;

    this.usuarios.push(dummyUsuarioDto1, dummyUsuarioDto2, dummyUsuarioDto3);


    const dummyReseniaDto1 = new ReseniaDto();
    dummyReseniaDto1.texto = 'Muy buen producto';
    dummyReseniaDto1.calificacion = 9;
    dummyReseniaDto1.usuario = {id: 1, nombre: 'Diego'};

    const dummyReseniaDto2 = new ReseniaDto();
    dummyReseniaDto2.texto = 'Muy buen servicio';
    dummyReseniaDto2.calificacion = 9;
    dummyReseniaDto2.usuario = {id: 1, nombre: 'Ermin'};

    this.resenias.push(dummyReseniaDto1, dummyReseniaDto2);

    
    const dummyItemCatalogoDto1 = new CatalogoDto();
    dummyItemCatalogoDto1.tipo = 'producto';
    dummyItemCatalogoDto1.nombre = 'Leche en polvo 1 kg';
    dummyItemCatalogoDto1.descripcion = 'Bolsa de leche en polvo';
    dummyItemCatalogoDto1.precio = 5990;
    dummyItemCatalogoDto1.enOferta = true;
    dummyItemCatalogoDto1.idCategoria = 1;
    dummyItemCatalogoDto1.ubicacionX = '888555';
    dummyItemCatalogoDto1.ubicacionY = '789555';
    dummyItemCatalogoDto1.reseniaTexto = dummyReseniaDto1.texto;
    dummyItemCatalogoDto1.reseniaPuntaje = dummyReseniaDto1.calificacion;

    const dummyItemCatalogoDto2 = new CatalogoDto();
    dummyItemCatalogoDto2.tipo = 'servicio';
    dummyItemCatalogoDto2.nombre = 'Tintura completa';
    dummyItemCatalogoDto2.descripcion = 'Servicio tinte de cabello';
    dummyItemCatalogoDto2.precio = 25000;
    dummyItemCatalogoDto2.enOferta = true;
    dummyItemCatalogoDto2.idCategoria = 2;
    dummyItemCatalogoDto2.ubicacionX = '888555';
    dummyItemCatalogoDto2.ubicacionY = '789555';
    dummyItemCatalogoDto2.reseniaTexto = dummyReseniaDto2.texto;
    dummyItemCatalogoDto2.reseniaPuntaje = dummyReseniaDto2.calificacion;

    this.catalogo.push(dummyItemCatalogoDto1, dummyItemCatalogoDto2);
    return this.catalogo;
  }

  getTodoElCatalogo(): CatalogoDto[] {
    return this.catalogo;
  }
  
  filtrarCatalogoByCategoriaId(categoriaId: number): CatalogoDto[] {
    return this.catalogo.filter((elemento) => elemento.idCategoria === categoriaId);
  }

  filtrarCatalogoByTexto(texto: string): CatalogoDto[] {
    return this.catalogo.filter((elemento) => elemento.nombre.includes(texto));
  }
 
  getDetalleItem(idItem: number): (CatalogoDto | undefined) {
    return this.catalogo[0];
  }

  agregarItemAlCatalogo(itemNuevo: CatalogoDto): CatalogoDto {
  const categoria = new CategoriaDto();
    categoria.nombre = 'Categoria dummy';
    categoria.activa = true;

  this.categorias.push(categoria);

  const resenia = new ReseniaDto()
    resenia.texto = itemNuevo.reseniaTexto;
    resenia.calificacion = itemNuevo.reseniaPuntaje;
    resenia.usuario = {id: 1, nombre: 'Diego'};

  this.resenias.push(resenia);

  const nuevoItem = new CatalogoDto();
    nuevoItem.tipo = itemNuevo.tipo;
    nuevoItem.nombre = itemNuevo.nombre;
    nuevoItem.descripcion= itemNuevo.descripcion;
    nuevoItem.precio = itemNuevo.precio;
    nuevoItem.enOferta = itemNuevo.enOferta;
    nuevoItem.descuento = itemNuevo.descuento;
    nuevoItem.idCategoria = 1;
    nuevoItem.ubicacionX = itemNuevo.ubicacionX;
    nuevoItem.ubicacionY = itemNuevo.ubicacionY;
    nuevoItem.reseniaTexto = "Muy buen producto";
    nuevoItem.reseniaPuntaje = 8;

  this.catalogo.push(nuevoItem);
  return nuevoItem;
  }

  // Servicios para el Home:

  getAllCategorias(): CategoriaDto[] {
    return this.categorias;
  }

  getOfertas(): CatalogoDto[] {
    return this.catalogo.slice(0,1);
  }

  editarItemCatalogo(itemId: number, updateItemCatalogoDto: UpdateItemCatalogoDto): CatalogoDto {
    return this.catalogo[0];
  }
}