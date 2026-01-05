<?php
header('Content-Type: application/json');
session_start();
if (empty($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'No autorizado']);
    exit;
}
require '../../config/database.php';

$id = intval($_GET['id'] ?? 0);
$uid = intval($_SESSION['user_id']);
if ($id <= 0) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'ID inválido']);
    exit;
}
$stmt = $pdo->prepare("DELETE FROM usuario_experienciadocente WHERE idExperienciaDocente = :id AND idDocente = :uid");
$success = $stmt->execute(['id' => $id, 'uid' => $uid]);
$stmt2 = $pdo->prepare("DELETE FROM experienciadocente WHERE idExperienciaDocente = :id");
$success2 = $stmt2->execute(['id' => $id]);

if ($stmt->rowCount() > 0 && $stmt2->rowCount() > 0) {
    echo json_encode(['success' => true]);
} else {
    http_response_code(404);
    echo json_encode(['success' => false, 'message' => 'No se encontró la experiencia']);
}