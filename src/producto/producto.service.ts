import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { TipoUsuario } from 'src/usuario/enum/tipo-usuario.enum';
import { ProductoDto } from './dto/producto.dto';
import { CategoriaDto } from './dto/categoria.dto';
import { ReseniaDto } from './dto/resenia.dto';
import { UsuarioDto } from 'src/usuario/dto/usuario.dto';
import { UpdateItemProductoDto } from './dto/update.producto.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Producto } from './entities/producto.entity';
import { Equal, Repository } from 'typeorm';
import { Categoria } from './entities/categoria.entity';


@Injectable()
export class ProductoService {
  private producto: ProductoDto[] = [];
  private categorias: CategoriaDto[] = [];
  private resenias: ReseniaDto[] = [];
  private usuarios: UsuarioDto[] = [];

  // Contadores para simular IDs autoincrementables de BD
  private nextProductoId = 1;
  private nextCategoriaId = 1;

  constructor(
    @InjectRepository(Producto)
    private readonly productoRepository: Repository<Producto>,

    @InjectRepository(Categoria)
    private readonly categoriaRepository: Repository<Categoria>
  ){}

  cargarProductoDummy() {
    this.producto = [];
    this.categorias = [];
    this.resenias = [];
    this.usuarios = [];
    this.nextProductoId = 1;  
    this.nextCategoriaId = 1;  

    const dummyCategoriaDto1 = new CategoriaDto();
    dummyCategoriaDto1.id = this.nextCategoriaId++; 
    dummyCategoriaDto1.nombre = 'Alimentos';
    dummyCategoriaDto1.activa = true;

    const dummyCategoriaDto2 = new CategoriaDto();
    dummyCategoriaDto2.id = this.nextCategoriaId++; 
    dummyCategoriaDto2.nombre = 'Salud';
    dummyCategoriaDto2.activa = true;

    const dummyCategoriaDto3 = new CategoriaDto();
    dummyCategoriaDto3.id = this.nextCategoriaId++;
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

    
    const dummyItemProductoDto1 = new ProductoDto();
    dummyItemProductoDto1.id = this.nextProductoId++; // 1
    dummyItemProductoDto1.tipo = 'producto';
    dummyItemProductoDto1.nombre = 'Leche en polvo 1 kg';
    dummyItemProductoDto1.descripcion = 'Bolsa de leche en polvo';
    dummyItemProductoDto1.precio = 5990;
    dummyItemProductoDto1.enOferta = true;
    dummyItemProductoDto1.descuento = 10;
    dummyItemProductoDto1.idCategoria = 1;
    dummyItemProductoDto1.ubicacionX = '888555';
    dummyItemProductoDto1.ubicacionY = '789555';
    dummyItemProductoDto1.reseniaTexto = dummyReseniaDto1.texto;
    dummyItemProductoDto1.reseniaPuntaje = dummyReseniaDto1.calificacion;

    const dummyItemProductoDto2 = new ProductoDto();
    dummyItemProductoDto2.id = this.nextProductoId++; // 2
    dummyItemProductoDto2.tipo = 'producto';
    dummyItemProductoDto2.nombre = 'Shampoo cubre canas';
    dummyItemProductoDto2.descripcion = 'Producto para cambiar, cubrir canas o realzar el color del cabello';
    dummyItemProductoDto2.precio = 25000;
    dummyItemProductoDto2.enOferta = true;
    dummyItemProductoDto2.descuento = 5;
    dummyItemProductoDto2.idCategoria = 2;
    dummyItemProductoDto2.ubicacionX = '888555';
    dummyItemProductoDto2.ubicacionY = '789555';
    dummyItemProductoDto2.reseniaTexto = dummyReseniaDto2.texto;
    dummyItemProductoDto2.reseniaPuntaje = dummyReseniaDto2.calificacion;

    this.producto.push(dummyItemProductoDto1, dummyItemProductoDto2);
    return this.producto;
  }

   async getTodoElProducto(): Promise<Producto[]> {
    return await this.productoRepository.find();
  }

  async filtrarProductoByCategoriaId(idCategoria: number): Promise<Producto[]> {
    return await this.productoRepository.find({
      where: { idCategoria }
    });
  }


  filtrarProductoByTexto(texto: string): ProductoDto[] {
    // Si el input está vacío es un error de cliente
    if (!texto || texto.trim() === '') {
      throw new BadRequestException(`Debe ingresar un texto para realizar la búsqueda.`);
    }
    const textoLowerCase = texto.toLowerCase();
    const productosFiltrados = this.producto.filter((elemento) => {
      const nombre = elemento.nombre ? elemento.nombre.toLowerCase() : '';
      const descripcion = elemento.descripcion ? elemento.descripcion.toLowerCase() : '';
      return nombre.includes(textoLowerCase) || descripcion.includes(textoLowerCase);
    });

    if (productosFiltrados.length === 0) {
      throw new NotFoundException(`No se encontraron productos con el texto: "${texto}"`);
    }

    return productosFiltrados;
  }

  getDetalleItem(idItem: number): ProductoDto {
    const item = this.producto.find((p) => p.id === idItem);
    if (!item) {
      throw new NotFoundException(`Producto con ID ${idItem} no encontrado`);
    }
    return item;
  }

  agregarItemAlProducto(itemNuevo: ProductoDto): ProductoDto {
    // Validamos que la categoría exista
    const categoria = this.categorias.find((c) => c.id === itemNuevo.idCategoria);
    if (!categoria) {
      throw new NotFoundException(`La categoría con ID ${itemNuevo.idCategoria} no existe`);
    }

    // Validar duplicidad por nombre o sku (si manejas sku en DTO)
    if (itemNuevo.nombre && this.existsByName(itemNuevo.nombre)) {
      throw new BadRequestException(`Ya existe un producto con el nombre: "${itemNuevo.nombre}"`);
    }
    if ((itemNuevo as any).sku && this.existsBySku((itemNuevo as any).sku)) {
      throw new BadRequestException(`Ya existe un producto con el SKU: "${(itemNuevo as any).sku}"`);
    }

    // Asignamos un nuevo ID y creamos copia para evitar mutar el objeto externo
    const nuevo: ProductoDto = { ...itemNuevo, id: this.nextProductoId++ };
    this.producto.push(nuevo);
    return nuevo;
  }

  // Servicios para el Home:
  async getAllCategorias(): Promise<Categoria[]> {
    return await this.categoriaRepository.find();
  }

  async getOfertas(): Promise<Producto[]> {
    const productos = await this.productoRepository.find({
      where: { enOferta: true },
    });

    return productos;
  }

  editarItemProducto(itemId: number, updateItemProductoDto: UpdateItemProductoDto): ProductoDto {
    const itemIndex = this.producto.findIndex((p) => p.id === itemId);
    if (itemIndex === -1) {
      throw new NotFoundException(`Producto con ID ${itemId} no encontrado`);
    }

    const itemActual = this.producto[itemIndex];

    // Validar si la nueva categoría existe (si se está actualizando)
    if (updateItemProductoDto.idCategoria !== undefined && updateItemProductoDto.idCategoria !== null) {
      const categoria = this.categorias.find((c) => c.id === updateItemProductoDto.idCategoria);
      if (!categoria) {
        throw new NotFoundException(`La categoría con ID ${updateItemProductoDto.idCategoria} no existe`);
      }
    }

    // Si se actualiza nombre o sku, validar duplicidad (evitar chocar con otros items)
    if (updateItemProductoDto.nombre && this.producto.some(p => p.id !== itemId && p.nombre.toLowerCase() === updateItemProductoDto.nombre.toLowerCase())) {
      throw new BadRequestException(`Ya existe otro producto con el nombre "${updateItemProductoDto.nombre}"`);
    }
    if ((updateItemProductoDto as any).sku && this.producto.some(p => p.id !== itemId && (p as any).sku === (updateItemProductoDto as any).sku)) {
      throw new BadRequestException(`Ya existe otro producto con el SKU "${(updateItemProductoDto as any).sku}"`);
    }

    // Aplicar las actualizaciones (mutamos el objeto del array porque trabajas en memoria)
    const itemActualizado = Object.assign(itemActual, updateItemProductoDto);
    this.producto[itemIndex] = itemActualizado;
    return itemActualizado;
  }

  /* -----------------------
     Helper methods (para Pipes / controllers)
     ----------------------- */

  existsByName(nombre: string): boolean {
    return this.producto.some(p => p.nombre && p.nombre.toLowerCase() === nombre.toLowerCase());
  }

  existsBySku(sku: string): boolean {
    return this.producto.some(p => (p as any).sku && (p as any).sku === sku);
  }

  getProductoIndexById(id: number): number {
    return this.producto.findIndex(p => p.id === id);
  }
}