USE sports_agent_system;

-- Insert Users

-- Admin User
INSERT INTO users (username, email, password_hash, first_name, last_name, role, status, phone) 
VALUES ('admin_john', 'admin@sportssystem.com', 'hashed_password_1', 'John', 'Administrator', 'admin', 'active', '+1-555-0100');

-- Agents
INSERT INTO users (username, email, password_hash, first_name, last_name, role, status, phone) 
VALUES 
('agent_silva', 'silva@agencyworld.com', 'hashed_password_2', 'Carlos', 'Silva', 'agent', 'active', '+1-555-0101'),
('agent_martinez', 'martinez@soccerpro.com', 'hashed_password_3', 'Antonio', 'Martinez', 'agent', 'active', '+1-555-0102'),
('agent_johnson', 'johnson@elite.com', 'hashed_password_4', 'Michael', 'Johnson', 'agent', 'active', '+1-555-0103');

-- Players
INSERT INTO users (username, email, password_hash, first_name, last_name, role, status, phone) 
VALUES 
('player_neymar', 'neymar@players.com', 'hashed_password_5', 'Neymar', 'Santos', 'player', 'active', '+55-11-9999-0001'),
('player_messi', 'messi@players.com', 'hashed_password_6', 'Lionel', 'Messi', 'player', 'active', '+54-11-9999-0002'),
('player_ronaldo', 'ronaldo@players.com', 'hashed_password_7', 'Cristiano', 'Ronaldo', 'player', 'active', '+351-91-9999-0003'),
('player_salah', 'salah@players.com', 'hashed_password_8', 'Mohamed', 'Salah', 'player', 'active', '+20-100-9999-0004');

-- Club Managers
INSERT INTO users (username, email, password_hash, first_name, last_name, role, status, phone) 
VALUES 
('manager_real', 'manager@realmadrid.com', 'hashed_password_9', 'Pedro', 'Garcia', 'club_manager', 'active', '+34-91-9999-0005'),
('manager_barcelona', 'manager@barcelona.com', 'hashed_password_10', 'Elena', 'Rodriguez', 'club_manager', 'active', '+34-93-9999-0006'),
('manager_man_city', 'manager@mancity.com', 'hashed_password_11', 'David', 'Wilson', 'club_manager', 'active', '+44-161-9999-0007');

-- Insert Agents data
INSERT INTO agents (user_id, license_number, agency_name, commission_rate, experience_years, verified) 
VALUES 
(2, 'AG001', 'Silva Agency', 5.50, 15, TRUE),
(3, 'AG002', 'Soccer Pro Management', 6.00, 12, TRUE),
(4, 'AG003', 'Elite Sports International', 7.00, 8, FALSE);

-- Insert Clubs data
INSERT INTO clubs (name, city, country, league, manager_id, founded_year) 
VALUES 
('Real Madrid', 'Madrid', 'Spain', 'La Liga', 9, 1902),
('Barcelona', 'Barcelona', 'Spain', 'La Liga', 10, 1899),
('Manchester City', 'Manchester', 'England', 'Premier League', 11, 1880),
('Liverpool', 'Liverpool', 'England', 'Premier League', NULL, 1892);

-- Insert Club Managers data
INSERT INTO club_managers (user_id, club_id, position_title, phone_number, office_address) 
VALUES 
(9, 1, 'Head Manager', '+34-91-4500001', '28036 Madrid, Spain'),
(10, 2, 'Head Manager', '+34-93-4960300', '08028 Barcelona, Spain'),
(11, 3, 'Sporting Director', '+44-161-4708200', 'Manchester, England');

-- Insert Players data
INSERT INTO players (user_id, jersey_number, position, height_cm, weight_kg, agent_id, club_id, date_of_birth, nationality) 
VALUES 
(5, 10, 'Forward', 175, 68, 2, 3, '1992-02-05', 'Brazilian'),
(6, 30, 'Forward', 170, 67, 2, 2, '1987-06-24', 'Argentine'),
(7, 7, 'Forward', 185, 84, 3, 1, '1985-02-05', 'Portuguese'),
(8, 11, 'Forward', 175, 71, 2, 4, '1992-06-15', 'Egyptian');

-- Insert Contracts data
INSERT INTO contracts (agent_id, player_id, club_id, start_date, end_date, salary, status, contract_type) 
VALUES 
(2, 1, 3, '2023-07-01', '2026-06-30', 500000.00, 'active', 'Professional'),
(2, 2, 2, '2023-08-01', '2024-12-31', 600000.00, 'active', 'Professional'),
(3, 3, 1, '2022-09-01', '2025-08-31', 750000.00, 'active', 'Professional'),
(2, 4, 4, '2023-06-15', '2026-06-14', 450000.00, 'active', 'Professional');
