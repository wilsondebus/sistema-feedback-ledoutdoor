CREATE DATABASE FeedbackLedOutdoor;

USE FeedbackLedOutdoor; 

CREATE TABLE Vendedor (
    id INT IDENTITY(1,1) PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    ativo BIT NOT NULL DEFAULT 1
);

CREATE TABLE Avaliacao (
    id INT IDENTITY(1,1) PRIMARY KEY,
    fk_vendedor INT NULL,
    nota INT NOT NULL,
    comentario VARCHAR(2000),
    data_avaliacao DATETIME NOT NULL DEFAULT GETDATE(),

    CONSTRAINT chk_nota
        CHECK (nota BETWEEN 0 AND 5),

    CONSTRAINT fk_avaliacao_vendedor
        FOREIGN KEY (fk_vendedor) REFERENCES Vendedor(id)
);

INSERT INTO Vendedor (nome) VALUES
('Arthur'),
('Juliano'),
('Wilson'),
('Iago');


SELECT * FROM Vendedor;