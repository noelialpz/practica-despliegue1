CREATE DATABASE biblioteca; 
USE biblioteca; 

CREATE TABLE categorias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR (255)
);

CREATE TABLE libros (
    id INT AUTO_INCREMENT PRIMARY KEY, 
    nombre VARCHAR (255),
    autor VARCHAR (255) DEFAULT NULL,
    categoria_id INT DEFAULT NULL,
    precio DECIMAL(10,2) DEFAULT NULL,
     CONSTRAINT fk_libro_categoria
    FOREIGN KEY (categoria_id) REFERENCES categorias(id)
);

INSERT INTO categorias (nombre) VALUES 
('Ficción'),
('Historia'),
('Ciencia'),
('Arte'),
('Infantil');

INSERT INTO libros (nombre, autor, categoria_id, precio) VALUES
('El Hobbit', 'J.R.R. Tolkien', 1, 19.99),
('1984', 'George Orwell', 1, 17.50),
('Sapiens', 'Yuval Noah Harari', 2, 22.00),
('Breves respuestas a las grandes preguntas', 'Stephen Hawking', 3, 18.75),
('El arte de la guerra', 'Sun Tzu', 4, 14.99),
('Matilda', 'Roald Dahl', 5, 12.50);