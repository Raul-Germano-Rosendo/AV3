-- Script SQL para criar o banco de dados e tabelas necessárias para o projeto Aerocode
-- Execute este script no MySQL para configurar o banco de dados

-- Criar o banco de dados se não existir
CREATE DATABASE IF NOT EXISTS aerocode_db
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

-- Usar o banco de dados criado
USE aerocode_db;

-- Criar tabela para usuários
CREATE TABLE IF NOT EXISTS User (
    id        INT AUTO_INCREMENT PRIMARY KEY,
    username  VARCHAR(255) NOT NULL UNIQUE,
    password  VARCHAR(255) NOT NULL,
    name      VARCHAR(255),
    role      VARCHAR(50) DEFAULT 'user',
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Criar tabela para aeronaves
CREATE TABLE IF NOT EXISTS Aircraft (
    id        INT AUTO_INCREMENT PRIMARY KEY,
    serial    VARCHAR(255) NOT NULL UNIQUE,
    model     VARCHAR(255) NOT NULL,
    manufacturer VARCHAR(255) NOT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Criar tabela para peças
CREATE TABLE IF NOT EXISTS Part (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    code       VARCHAR(255) NOT NULL UNIQUE,
    name       VARCHAR(255) NOT NULL,
    description TEXT,
    aircraftId INT,
    FOREIGN KEY (aircraftId) REFERENCES Aircraft(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Criar tabela para etapas
CREATE TABLE IF NOT EXISTS Step (
    id        INT AUTO_INCREMENT PRIMARY KEY,
    name      VARCHAR(255) NOT NULL,
    sequence  INT NOT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Criar tabela para funcionários
CREATE TABLE IF NOT EXISTS Employee (
    id        INT AUTO_INCREMENT PRIMARY KEY,
    name      VARCHAR(255) NOT NULL,
    role      VARCHAR(255) NOT NULL,
    hiredAt   DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Criar tabela para testes
CREATE TABLE IF NOT EXISTS Test (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(255) NOT NULL,
    description TEXT,
    executedAt  DATETIME
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Inserir dados iniciais de exemplo

-- Usuários
INSERT INTO User (username, password, name, role) VALUES
('admin', '$2b$10$example.hash.for.admin', 'Administrador', 'admin'),
('user1', '$2b$10$example.hash.for.user1', 'Usuário 1', 'user');

-- Aeronaves
INSERT INTO Aircraft (serial, model, manufacturer) VALUES
('ABC123', 'Embraer E190', 'Embraer'),
('DEF456', 'Boeing 737', 'Boeing'),
('GHI789', 'Airbus A320', 'Airbus');

-- Peças
INSERT INTO Part (code, name, description, aircraftId) VALUES
('P001', 'Motor Principal', 'Motor principal da aeronave', 1),
('P002', 'Asa Esquerda', 'Asa esquerda da aeronave', 1),
('P003', 'Trem de Pouso', 'Sistema de trem de pouso', 2),
('P004', 'Painel de Controle', 'Painel de instrumentos', 3);

-- Etapas
INSERT INTO Step (name, sequence) VALUES
('Montagem Estrutura', 1),
('Instalação Sistemas', 2),
('Testes Elétricos', 3),
('Pintura', 4),
('Inspeção Final', 5);

-- Funcionários
INSERT INTO Employee (name, role) VALUES
('João Silva', 'Montador'),
('Maria Santos', 'Engenheira'),
('Pedro Oliveira', 'Técnico'),
('Ana Costa', 'Supervisor');

-- Testes
INSERT INTO Test (name, description) VALUES
('Teste de Pressão', 'Verificação de pressão hidráulica'),
('Teste Elétrico', 'Verificação de sistemas elétricos'),
('Teste de Vibração', 'Análise de vibração estrutural');

-- Criar usuário para a aplicação (opcional - ajuste senha conforme necessário)
-- GRANT ALL PRIVILEGES ON aerocode_db.* TO 'aerocode_user'@'localhost' IDENTIFIED BY 'password123';
-- FLUSH PRIVILEGES;

-- Verificar se os dados foram inseridos corretamente
SELECT 'Database setup completed successfully!' AS Status;
