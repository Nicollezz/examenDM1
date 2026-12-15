CREATE DATABASE IF NOT EXISTS app_productos;
USE app_productos;

CREATE TABLE IF NOT EXISTS Producto (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(120) NOT NULL,
    descripcion VARCHAR(255) NOT NULL,
    precio DECIMAL(10, 2) NOT NULL,
    estado VARCHAR(30) NOT NULL,
    categoria VARCHAR(80) NOT NULL,
    urlFotografia VARCHAR(255)
);