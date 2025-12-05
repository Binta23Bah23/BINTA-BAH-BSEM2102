-- Create the agent management system database
CREATE DATABASE IF NOT EXISTS sports_agent_system;
USE sports_agent_system;

-- Users table with role-based access
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(100) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  role ENUM('admin', 'agent', 'player', 'club_manager') NOT NULL,
  status ENUM('active', 'inactive', 'suspended') DEFAULT 'active',
  phone VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Agents table (extends users)
CREATE TABLE agents (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT UNIQUE NOT NULL,
  license_number VARCHAR(50) UNIQUE NOT NULL,
  agency_name VARCHAR(150),
  commission_rate DECIMAL(5, 2),
  experience_years INT,
  verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Players table (extends users)
CREATE TABLE players (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT UNIQUE NOT NULL,
  jersey_number INT,
  position VARCHAR(50),
  height_cm INT,
  weight_kg INT,
  agent_id INT,
  club_id INT,
  date_of_birth DATE,
  nationality VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (agent_id) REFERENCES agents(id) ON DELETE SET NULL
);

-- Clubs table
CREATE TABLE clubs (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(150) UNIQUE NOT NULL,
  city VARCHAR(100),
  country VARCHAR(100),
  league VARCHAR(100),
  manager_id INT,
  founded_year INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (manager_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Club Managers table (extends users)
CREATE TABLE club_managers (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT UNIQUE NOT NULL,
  club_id INT NOT NULL,
  position_title VARCHAR(100),
  phone_number VARCHAR(20),
  office_address VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (club_id) REFERENCES clubs(id) ON DELETE CASCADE
);

-- Contracts table for agent-player relationships
CREATE TABLE contracts (
  id INT PRIMARY KEY AUTO_INCREMENT,
  agent_id INT NOT NULL,
  player_id INT NOT NULL,
  club_id INT,
  start_date DATE NOT NULL,
  end_date DATE,
  salary DECIMAL(15, 2),
  status ENUM('active', 'pending', 'expired', 'terminated') DEFAULT 'pending',
  contract_type VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (agent_id) REFERENCES agents(id) ON DELETE CASCADE,
  FOREIGN KEY (player_id) REFERENCES players(id) ON DELETE CASCADE,
  FOREIGN KEY (club_id) REFERENCES clubs(id) ON DELETE SET NULL
);

-- Create indexes for faster queries
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_status ON users(status);
CREATE INDEX idx_players_agent ON players(agent_id);
CREATE INDEX idx_players_club ON players(club_id);
CREATE INDEX idx_contracts_agent ON contracts(agent_id);
CREATE INDEX idx_contracts_player ON contracts(player_id);
CREATE INDEX idx_contracts_status ON contracts(status);
