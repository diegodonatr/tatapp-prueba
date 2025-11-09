INSERT INTO USUARIO (id, nombre, rut, telefono, correo, tipo)
VALUES
  ('U001', 'Ana López', '12.345.678-9', 912345678, 'ana.lopez@mail.cl', 'Cliente'),
  ('U002', 'Bruno Díaz', '11.222.333-4', 922334455, 'bruno.diaz@mail.cl', 'Cliente'),
  ('U003', 'Carla Mora', '10.987.654-3', 933445566, 'carla.mora@mail.cl', 'Admin'),
  ('U004', 'David Soto', '13.456.789-K', 944556677, 'david.soto@mail.cl', 'Cliente'),
  ('U005', 'Eva Cortés', '14.567.890-1', 955667788, 'eva.cortes@mail.cl', 'Cliente'),
  ('U006', 'Felipe Vera', '15.678.901-2', 966778899, 'felipe.vera@mail.cl', 'Cliente'),
  ('U007', 'Gala Rivas', '16.789.012-3', 977889900, 'gala.rivas@mail.cl', 'Cliente'),
  ('U008', 'Hugo Neira', '17.890.123-4', 988990011, 'hugo.neira@mail.cl', 'Cliente'),
  ('U009', 'Inés Plaza', '18.901.234-5', 999001122, 'ines.plaza@mail.cl', 'Admin'),
  ('U010', 'Javier Muñoz', '19.012.345-6', 900112233, 'javier.munoz@mail.cl', 'Cliente');

INSERT INTO PRODUCTO (id, tipo, nombre, descripcion, precio, en_oferta, descuento, id_categoria, ubicacionX, ubicacionY, resenia_texto, resenia_puntaje)
VALUES
  ('P001', 'Electrónico', 'Teclado Mecánico', 'Teclado con switches rojos', 85000, false, 0, 'C-TEC', 'A-1', 'B-2', 'Muy bueno', 5),
  ('P002', 'Ropa', 'Polerón Gris', 'Polerón de algodón talla L', 29990, true, 10, 'C-ROP', 'B-3', 'C-1', 'Cómodo', 4),
  ('P003', 'Hogar', 'Tostadora', 'Tostadora 2 ranuras', 19990, false, 0, 'C-HOG', 'A-2', 'B-1', 'Funciona bien', 4),
  ('P004', 'Electrónico', 'Mouse Inalámbrico', 'Mouse ergonómico 6 botones', 24500, false, 0, 'C-TEC', 'A-1', 'B-3', 'Se desconecta', 2),
  ('P005', 'Libro', 'SQL Avanzado', 'Libro de consultas SQL', 35000, true, 5, 'C-LIB', 'C-1', 'A-1', 'Excelente libro', 5),
  ('P006', 'Ropa', 'Zapatillas Negras', 'Zapatillas urbanas talla 42', 49990, false, 0, 'C-ROP', 'B-4', 'C-2', 'Muy cómodas', 5),
  ('P007', 'Hogar', 'Hervidor Eléctrico', 'Hervidor 1.7L acero', 22000, false, 0, 'C-HOG', 'A-2', 'B-2', 'Rápido', 4),
  ('P008', 'Electrónico', 'Audífonos Bluetooth', 'Audífonos over-ear con cancelación', 79990, true, 15, 'C-TEC', 'A-1', 'B-4', 'Se escuchan genial', 5),
  ('P009', 'Ropa', 'Jeans Azules', 'Jeans clásicos rectos', 34990, false, 0, 'C-ROP', 'B-3', 'C-3', 'Buena tela', 4),
  ('P010', 'Hogar', 'Lámpara Escritorio', 'Lámpara LED luz cálida', 18000, true, 5, 'C-HOG', 'A-3', 'C-1', 'Ilumina poco', 3);

INSERT INTO CARRITO (id_usuario)
VALUES
  ('U001'), ('U002'), ('U003'), ('U004'), ('U005'),
  ('U006'), ('U007'), ('U008'), ('U009'), ('U010');

INSERT INTO CARRITO_PRODUCTO (id_usuario, id_producto, cantidad)
VALUES
  ('U001', 'P001', 1),
  ('U001', 'P004', 1),
  ('U002', 'P002', 2),
  ('U004', 'P008', 1),
  ('U004', 'P005', 1),
  ('U004', 'P001', 1),
  ('U005', 'P006', 1),
  ('U007', 'P003', 1),
  ('U007', 'P007', 1),
  ('U008', 'P010', 3),
  ('U010', 'P002', 1),
  ('U010', 'P009', 1);