CREATE TABLE CATEGORIA (
    id_categoria INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    imagen LONGTEXT NULL, 
    activo BOOLEAN NOT NULL
);
DELETE FROM PRODUCTO WHERE id_categoria IN ('C-TEC', 'C-HOG', 'C-ROP', 'C-LIB');

ALTER TABLE PRODUCTO 
MODIFY id_categoria INT UNSIGNED NOT NULL; 

INSERT INTO CATEGORIA (id_categoria, nombre, imagen, activo) VALUES
(1, 'Electrónico', NULL, TRUE),
(2, 'Ropa', NULL, TRUE),
(3, 'Hogar', NULL, TRUE),
(4, 'Libro', NULL, TRUE);

ALTER TABLE PRODUCTO
ADD CONSTRAINT fk_producto_categoria
FOREIGN KEY (id_categoria) REFERENCES CATEGORIA (id_categoria);