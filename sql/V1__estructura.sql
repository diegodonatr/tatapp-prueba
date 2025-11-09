CREATE TABLE `USUARIO` (
  `id` VARCHAR(40) PRIMARY KEY,
  `nombre` VARCHAR(20),
  `rut` Varchar(12),
  `telefono` VARCHAR(9),
  `correo` VARCHAR(100),
  `tipo` VARCHAR(10)
);

CREATE TABLE `PRODUCTO` (
  `id` VARCHAR(40) PRIMARY KEY,
  `tipo` VARCHAR(20),
  `nombre` VARCHAR(50),
  `descripcion` VARCHAR(50),
  `precio` int,
  `en_oferta` BOOLEAN,
  `descuento` int,
  `id_categoria` VARCHAR(40),
  `ubicacionX` VARCHAR(10),
  `ubicacionY` VARCHAR(10),
  `resenia_texto` VARCHAR(255),
  `resenia_puntaje` int
);

CREATE TABLE `CARRITO` (
  `id_usuario` VARCHAR(40) NOT NULL PRIMARY KEY
);

CREATE TABLE `CARRITO_PRODUCTO` (
  `id_usuario` VARCHAR(40) NOT NULL,
  `id_producto` VARCHAR(40) NOT NULL,
  `cantidad` int NOT NULL DEFAULT 1,
  PRIMARY KEY (`id_usuario`, `id_producto`)
);

ALTER TABLE `CARRITO` ADD FOREIGN KEY (`id_usuario`) REFERENCES `USUARIO` (`id`);

ALTER TABLE `CARRITO_PRODUCTO` ADD FOREIGN KEY (`id_usuario`) REFERENCES `CARRITO` (`id_usuario`);

ALTER TABLE `CARRITO_PRODUCTO` ADD FOREIGN KEY (`id_producto`) REFERENCES `PRODUCTO` (`id`);
