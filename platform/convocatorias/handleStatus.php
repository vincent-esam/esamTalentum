<?php
header('Content-Type: application/json');
session_start();
$id = intval($_POST['id'] ?? 0);
$action = $_POST['action'] ?? '';
if ($action === "abrir") {
    $fechaFinal = $_POST['fechaFinal'] ?? '';
}

if ($id <= 0) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'ID de convocatoria inválido']);
    exit;
}

if (empty($_SESSION['logged_in']) || $_SESSION['role'] !== 2) {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Acceso denegado']);
    exit;
}

require __DIR__ . '/../../config/database.php';
if ($action === 'cerrar') {
    $stmt = $pdo->prepare("UPDATE convocatorias 
    SET estado='cerrada', fechaFinal=NOW() 
    WHERE idConvocatoria=:id");
    $stmt->execute(['id' => $id]);
} elseif ($action === 'abrir') {
    $stmt = $pdo->prepare("UPDATE convocatorias SET estado='abierta', fechaFinal=:fechaFinal WHERE idConvocatoria=:id");
    $stmt->execute(['id' => $id, 'fechaFinal' => $fechaFinal]);
}

echo json_encode(['success' => true]);
exit;