<?php
/**
 * User Manager Class - Handles all user operations
 */
class UserManager {
    private $pdo;

    public function __construct($pdo) {
        $this->pdo = $pdo;
    }

    /**
     * Get all users with optional role filter
     */
    public function getAllUsers($role = null) {
        if ($role && $role !== 'all') {
            $stmt = $this->pdo->prepare('SELECT * FROM users WHERE role = ? ORDER BY created_at DESC');
            $stmt->execute([$role]);
        } else {
            $stmt = $this->pdo->query('SELECT * FROM users ORDER BY created_at DESC');
        }
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Get user by ID with role-specific details
     */
    public function getUserById($id) {
        $stmt = $this->pdo->prepare('SELECT * FROM users WHERE id = ?');
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    /**
     * Create new user
     */
    public function createUser($data) {
        try {
            $stmt = $this->pdo->prepare(
                'INSERT INTO users (username, email, password_hash, first_name, last_name, role, phone, status)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
            );
            
            $password_hash = password_hash($data['password'] ?? 'default123', PASSWORD_BCRYPT);
            
            $stmt->execute([
                $data['username'],
                $data['email'],
                $password_hash,
                $data['first_name'],
                $data['last_name'],
                $data['role'],
                $data['phone'] ?? null,
                'active'
            ]);
            
            return $this->pdo->lastInsertId();
        } catch (PDOException $e) {
            throw new Exception('Error creating user: ' . $e->getMessage());
        }
    }

    /**
     * Update user
     */
    public function updateUser($id, $data) {
        try {
            $fields = [];
            $values = [];

            foreach ($data as $key => $value) {
                if ($key !== 'id' && $key !== 'password') {
                    $fields[] = "$key = ?";
                    $values[] = $value;
                }
            }

            $values[] = $id;
            $stmt = $this->pdo->prepare('UPDATE users SET ' . implode(', ', $fields) . ' WHERE id = ?');
            $stmt->execute($values);
            
            return true;
        } catch (PDOException $e) {
            throw new Exception('Error updating user: ' . $e->getMessage());
        }
    }

    /**
     * Delete user
     */
    public function deleteUser($id) {
        try {
            $stmt = $this->pdo->prepare('DELETE FROM users WHERE id = ?');
            return $stmt->execute([$id]);
        } catch (PDOException $e) {
            throw new Exception('Error deleting user: ' . $e->getMessage());
        }
    }

    /**
     * Get user count by role
     */
    public function getUserCountByRole() {
        $stmt = $this->pdo->query(
            'SELECT role, COUNT(*) as count FROM users GROUP BY role'
        );
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Get agents with details
     */
    public function getAgentsWithDetails() {
        $stmt = $this->pdo->query(
            'SELECT u.id, u.username, u.email, u.first_name, u.last_name, 
                    a.license_number, a.agency_name, a.commission_rate, a.verified
             FROM users u
             LEFT JOIN agents a ON u.id = a.user_id
             WHERE u.role = "agent"
             ORDER BY u.created_at DESC'
        );
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Get players with agent and club info
     */
    public function getPlayersWithDetails() {
        $stmt = $this->pdo->query(
            'SELECT u.id, u.username, u.email, u.first_name, u.last_name,
                    p.position, p.jersey_number, p.nationality,
                    a.agency_name, c.name as club_name
             FROM users u
             LEFT JOIN players p ON u.id = p.user_id
             LEFT JOIN agents a ON p.agent_id = a.id
             LEFT JOIN clubs c ON p.club_id = c.id
             WHERE u.role = "player"
             ORDER BY u.created_at DESC'
        );
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Get contracts with all details
     */
    public function getContracts() {
        $stmt = $this->pdo->query(
            'SELECT c.id, c.start_date, c.end_date, c.salary, c.status, c.contract_type,
                    a_user.first_name as agent_name, p_user.first_name as player_name, 
                    cl.name as club_name
             FROM contracts c
             LEFT JOIN agents ag ON c.agent_id = ag.id
             LEFT JOIN users a_user ON ag.user_id = a_user.id
             LEFT JOIN players pl ON c.player_id = pl.id
             LEFT JOIN users p_user ON pl.user_id = p_user.id
             LEFT JOIN clubs cl ON c.club_id = cl.id
             ORDER BY c.created_at DESC'
        );
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
}
?>
