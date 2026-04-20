-- Script SQL para crear la base de datos y tabla de productos

-- Crear base de datos
CREATE DATABASE IF NOT EXISTS inventario_electronico;
USE inventario_electronico;

-- Crear tabla productos
CREATE TABLE IF NOT EXISTS productos (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(100) NOT NULL,
  categoria VARCHAR(50) NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  descripcion TEXT,
  fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insertar productos de ejemplo
INSERT INTO productos (nombre, categoria, precio, stock, descripcion) VALUES
('Laptop Dell Inspiron 15', 'Laptops', 899.99, 10, 'Laptop de 15 pulgadas con procesador Intel Core i5'),
('iPhone 13 Pro', 'Celulares', 1099.99, 5, 'Teléfono inteligente Apple con cámara de 12MP'),
('Samsung Galaxy Tab S7', 'Tablets', 649.99, 8, 'Tablet Android de 11 pulgadas con S Pen incluido'),
('Audífonos Sony WH-1000XM4', 'Audio', 349.99, 15, 'Audífonos inalámbricos con cancelación de ruido'),
('Mouse Logitech MX Master 3', 'Accesorios', 99.99, 20, 'Mouse ergonómico inalámbrico para productividad'),
('Cámara Canon EOS Rebel T7i', 'Cámaras', 749.99, 3, 'Cámara DSLR de 24.2MP para fotografía'),
('Teclado Mecánico RGB', 'Accesorios', 129.99, 12, 'Teclado gaming con switches mecánicos y iluminación RGB'),
('Monitor LG 27UL850-W', 'Accesorios', 449.99, 7, 'Monitor 4K UHD de 27 pulgadas con HDR'),
('Smartwatch Garmin Forerunner 245', 'Accesorios', 299.99, 6, 'Reloj inteligente para deportes y fitness'),
('Impresora HP LaserJet Pro', 'Accesorios', 199.99, 9, 'Impresora láser monocromática para oficina');