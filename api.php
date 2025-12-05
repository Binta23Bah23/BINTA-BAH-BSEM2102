<?php
/**
 * RESTful API Endpoints with centralized JSON output and debug capture
 */

// Capture any stray output (warnings, notices, HTML)
ob_start();

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE');
header('Access-Control-Allow-Headers: Content-Type');

// Show errors in logs and buffer (we'll include buffer in JSON)
error_reporting(E_ALL);
ini_set('display_errors', 1);

try {
    require_once 'config.php';
    require_once 'user manager.php';
} catch (Exception $e) {
    http_response_code(500);
    $buf = ob_get_clean();
    $resp = ['success' => false, 'error' => 'Initialization failed: ' . $e->getMessage()];
    if (!empty($buf)) $resp['raw_output'] = $buf;
    echo json_encode($resp);
    exit;
}

$userManager = new UserManager($pdo);
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$action = $_GET['action'] ?? '';

$response = null;
try {
    switch ($action) {
        case 'get_users':
            $role = $_GET['role'] ?? null;
            $users = $userManager->getAllUsers($role);
            $response = ['success' => true, 'data' => $users];
            break;

        case 'get_user':
            $id = $_GET['id'] ?? null;
            if (!$id) throw new Exception('User ID required');
            $user = $userManager->getUserById($id);
            $response = ['success' => true, 'data' => $user];
            break;

        case 'get_stats':
            $stats = $userManager->getUserCountByRole();
            $response = ['success' => true, 'data' => $stats];
            break;

        case 'get_agents':
            $agents = $userManager->getAgentsWithDetails();
            $response = ['success' => true, 'data' => $agents];
            break;

        case 'get_players':
            $players = $userManager->getPlayersWithDetails();
            $response = ['success' => true, 'data' => $players];
            break;

        case 'get_contracts':
            $contracts = $userManager->getContracts();
            $response = ['success' => true, 'data' => $contracts];
            break;

        case 'create_user':
            if ($method !== 'POST') throw new Exception('POST method required');
            $data = json_decode(file_get_contents('php://input'), true);
            $id = $userManager->createUser($data);
            $response = ['success' => true, 'message' => 'User created', 'id' => $id];
            break;

        case 'update_user':
            if ($method !== 'PUT') throw new Exception('PUT method required');
            $data = json_decode(file_get_contents('php://input'), true);
            $userManager->updateUser($data['id'], $data);
            $response = ['success' => true, 'message' => 'User updated'];
            break;

        case 'delete_user':
            if ($method !== 'DELETE') throw new Exception('DELETE method required');
            $id = $_GET['id'] ?? null;
            if (!$id) throw new Exception('User ID required');
            $userManager->deleteUser($id);
            $response = ['success' => true, 'message' => 'User deleted'];
            break;

        case '':
            // No action provided — return an informational response
            $response = ['success' => false, 'error' => 'No action specified'];
            break;

        default:
            throw new Exception('Invalid action: ' . $action);
    }
} catch (Exception $e) {
    http_response_code(400);
    $response = ['success' => false, 'error' => $e->getMessage()];
}

// Capture any buffered output (warnings, notices, accidental HTML)
$buf = ob_get_clean();
if (!empty($buf)) {
    // Keep buffer short if long
    $short = strlen($buf) > 2000 ? substr($buf, 0, 2000) . '...[truncated]' : $buf;
    $response['raw_output'] = $short;
}

echo json_encode($response);
exit;
?>
