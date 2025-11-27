CREATE TABLE RESENIA (
    id_resenia INT AUTO_INCREMENT PRIMARY KEY,
    comentario VARCHAR(500) NOT NULL,
    calificacion INT NOT NULL
);

INSERT INTO RESENIA (comentario, calificacion) VALUES
('Excelente producto, superó mis expectativas', 5);

INSERT INTO RESENIA (comentario, calificacion) VALUES
('Buena calidad por el precio, pero podría mejorar el empaque', 4);

INSERT INTO RESENIA (comentario, calificacion) VALUES
('Regular, no cumple totalmente con la descripción', 3);

INSERT INTO RESENIA (comentario, calificacion) VALUES
('Mala experiencia, llegó defectuoso', 2);

INSERT INTO RESENIA (comentario, calificacion) VALUES
('Muy mala atención del vendedor, no lo recomiendo', 1);