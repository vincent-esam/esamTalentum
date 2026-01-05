<?php
header('Content-Type: application/json');
session_start();

if (empty($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'No autorizado']);
    exit;
}

require __DIR__ . '/../../config/database.php';

$id = intval($_GET['id'] ?? 0);
$uid = intval($_SESSION['user_id']);
if ($id <= 0) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'ID inválido']);
    exit;
}

$stmt = $pdo->prepare("
    DELETE FROM habilidadesblandas
     WHERE idHabilidadBlanda = :id
       AND idDocentes = :uid
");
$stmt->execute([
    'id' => $id,
    'uid' => $uid
]);

if ($stmt->rowCount() > 0) {
    echo json_encode(['success' => true]);
} else {
    http_response_code(404);
    echo json_encode(['success' => false, 'message' => 'No se encontró la habilidad']);
}