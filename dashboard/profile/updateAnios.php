<?php
header('Content-Type: application/json');
session_start();
if (empty($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'No autorizado']);
    exit;
}
require __DIR__ . '/../../config/database.php';

$uid = intval($_SESSION['user_id']);
$anios = intval($_POST['aniosDocencia'] ?? -1);
if ($anios < 0) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Valor inválido']);
    exit;
}

// Actualiza
$stmt = $pdo->prepare("
 UPDATE usuarios
SET aniosDocencia = :anios
WHERE id = :uid
");
$stmt->execute(['anios' => $anios, 'uid' => $uid]);

if ($stmt->rowCount() === 1) {
    echo json_encode(['success' => true, 'aniosDocencia' => $anios]);
} else {
    echo json_encode(['success' => false, 'message' => 'No se actualizó']);
}