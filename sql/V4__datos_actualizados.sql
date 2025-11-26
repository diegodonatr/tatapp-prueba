-- Los IDs 'U001', 'P001', etc., se asignan automáticamente como 1, 2, 3...
-- Los valores se insertan en el orden en que aparecen en el script original.


INSERT INTO USUARIO (id, nombre, rut, telefono, correo, tipo)
VALUES
  (1,'Ana López', '12.345.678-9', 912345678, 'ana.lopez@mail.cl', 'Cliente'), -- ID 1
  (2,'Bruno Díaz', '11.222.333-4', 922334455, 'bruno.diaz@mail.cl', 'Cliente'), -- ID 2
  (3,'Carla Mora', '10.987.654-3', 933445566, 'carla.mora@mail.cl', 'Admin'), -- ID 3
  (4,'David Soto', '13.456.789-K', 944556677, 'david.soto@mail.cl', 'Cliente'), -- ID 4
  (5,'Eva Cortés', '14.567.890-1', 955667788, 'eva.cortes@mail.cl', 'Cliente'), -- ID 5
  (6,'Felipe Vera', '15.678.901-2', 966778899, 'felipe.vera@mail.cl', 'Cliente'), -- ID 6
  (7,'Gala Rivas', '16.789.012-3', 977889900, 'gala.rivas@mail.cl', 'Cliente'), -- ID 7
  (8,'Hugo Neira', '17.890.123-4', 988990011, 'hugo.neira@mail.cl', 'Cliente'), -- ID 8
  (9,'Inés Plaza', '18.901.234-5', 999001122, 'ines.plaza@mail.cl', 'Admin'), -- ID 9
  (10,'Javier Muñoz', '19.012.345-6', 900112233, 'javier.munoz@mail.cl', 'Cliente'); -- ID 10



INSERT INTO PRODUCTO (id, tipo, nombre, descripcion, precio, en_oferta, descuento, id_categoria, ubicacionX, ubicacionY, resenia_texto, resenia_puntaje)
VALUES
  (1,'Electrónico', 'Teclado Mecánico', 'Teclado con switches rojos', 85000, false, 0, 1, 'A-1', 'B-2', 'Muy bueno', 5), -- ID 1
  (2,'Ropa', 'Polerón Gris', 'Polerón de algodón talla L', 29990, true, 10, 2, 'B-3', 'C-1', 'Cómodo', 4), -- ID 2
  (3,'Hogar', 'Tostadora', 'Tostadora 2 ranuras', 19990, false, 0, 3, 'A-2', 'B-1', 'Funciona bien', 4), -- ID 3
  (4,'Electrónico', 'Mouse Inalámbrico', 'Mouse ergonómico 6 botones', 24500, false, 0, 1, 'A-1', 'B-3', 'Se desconecta', 2), -- ID 4
  (5,'Libro', 'SQL Avanzado', 'Libro de consultas SQL', 35000, true, 5, 4, 'C-1', 'A-1', 'Excelente libro', 5), -- ID 5
  (6,'Ropa', 'Zapatillas Negras', 'Zapatillas urbanas talla 42', 49990, false, 0, 2, 'B-4', 'C-2', 'Muy cómodas', 5), -- ID 6
  (7,'Hogar', 'Hervidor Eléctrico', 'Hervidor 1.7L acero', 22000, false, 0, 3, 'A-2', 'B-2', 'Rápido', 4), -- ID 7
  (8,'Electrónico', 'Audífonos Bluetooth', 'Audífonos over-ear con cancelación', 79990, true, 15, 1, 'A-1', 'B-4', 'Se escuchan genial', 5), -- ID 8
  (9,'Ropa', 'Jeans Azules', 'Jeans clásicos rectos', 34990, false, 0, 2, 'B-3', 'C-3', 'Buena tela', 4), -- ID 9
  (10,'Hogar', 'Lámpara Escritorio', 'Lámpara LED luz cálida', 18000, true, 5, 3, 'A-3', 'C-1', 'Ilumina poco', 3); -- ID 10


-- 3. INSERT INTO CARRITO (id_usuario usa el ID numérico: 1-10)
INSERT INTO CARRITO (id_usuario)
VALUES
  (1), (2), (3), (4), (5),
  (6), (7), (8), (9), (10);


-- 4. INSERT INTO CARRITO_PRODUCTO (id_usuario y id_producto usan los IDs numéricos 1-10)
INSERT INTO CARRITO_PRODUCTO (id_usuario, id_producto, cantidad)
VALUES
  (1, 4, 1), -- U001 (1) compra P004 (4)
  (2, 2, 2), -- U002 (2) compra P002 (2)
  (4, 8, 1), -- U004 (4) compra P008 (8)
  (4, 5, 1), -- U004 (4) compra P005 (5)
  (4, 1, 1), -- U004 (4) compra P001 (1)
  (5, 6, 1), -- U005 (5) compra P006 (6)
  (7, 3, 1), -- U007 (7) compra P003 (3)
  (7, 7, 1), -- U007 (7) compra P007 (7)
  (8, 10, 3), -- U008 (8) compra P010 (10)
  (10, 2, 1), -- U010 (10) compra P002 (2)
  (10, 9, 1); -- U010 (10) compra P009 (9)