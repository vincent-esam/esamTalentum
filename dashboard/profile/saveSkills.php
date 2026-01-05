<?php
header('Content-Type: application/json');
session_start();

if (empty($_SESSION['logged_in']) || $_SESSION['role'] !== 4) {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Acceso denegado']);
    exit;
}

require __DIR__ . '/../../config/database.php';
$user_id = $_SESSION['user_id']; // usuarios.id

// 2. Recibir datos POST
$skill = trim($_POST['skill'] ?? '');

// 3. Validación básica
$errors = [];
if ($skill === '')
    $errors[] = 'La habilidad es obligatoria.';

if ($errors) {
    echo json_encode(['success' => false, 'errors' => $errors]);
    exit;
}

$sql = "INSERT INTO habilidadesblandas
    (habilidad, idDocentes)
  VALUES
    (:skill, :idDocentes)";
$stmt = $pdo->prepare($sql);
$stmt->execute([
    'skill' => $skill,
    'idDocentes' => $user_id,
]);

// 5. Devolver datos insertados para AJAX
$skill = [
    'id' => $pdo->lastInsertId(),
    'skill' => $skill,
    'idDocentes' => $user_id,
];

echo json_encode(['success' => true, 'skill' => $skill]);
