-- V3__alteraciones_y_fk.sql - SECCIÓN 1 (CORREGIDA)

-- SEGURIDAD: Desactivar verificación de FKs para permitir ALTER TABLE y UPDATE
SET FOREIGN_KEY_CHECKS = 0;

-- 1. DESMANTELAR DEPENDENCIAS
-- Se eliminan las FKs para poder modificar las columnas 'id' (PK) en las tablas padre.
ALTER TABLE CARRITO DROP FOREIGN KEY CARRITO_ibfk_1;
ALTER TABLE CARRITO_PRODUCTO DROP FOREIGN KEY CARRITO_PRODUCTO_ibfk_1;
ALTER TABLE CARRITO_PRODUCTO DROP FOREIGN KEY CARRITO_PRODUCTO_ibfk_2; -- <--- ¡ESTO FALTABA!
-- (O el nombre que le haya dado MySQL a esa FK, si es diferente)

-- El resto del script...
-- 1.5. LIMPIEZA DE DATOS (UPDATE)
-- 2. MODIFICAR ESTRUCTURA DE USUARIO
-- 3. MODIFICAR ESTRUCTURA DE PRODUCTO
-- 4. MODIFICAR EL RESTO DE COLUMNAS
-- 5. RESTAURAR CLAVES FORÁNEAS (Aquí restauras CARRITO_PRODUCTO_ibfk_2 al final)

-- SEGURIDAD: Reactivar verificación de FKs
SET FOREIGN_KEY_CHECKS = 1;