<?php
header('Content-Type: application/json');
session_start();
require __DIR__ . '/../../config/database.php';

if (empty($_SESSION['logged_in']) || $_SESSION['role'] !== 2) {
    http_response_code(403);
    echo json_encode(['success' => false]);
    exit;
}

$id = intval($_POST['notif_id'] ?? 0);
if ($id <= 0) {
    http_response_code(400);
    echo json_encode(['success' => false]);
    exit;
}

$stmt = $pdo->prepare("UPDATE notificaciones SET estado='leido' WHERE id=:id");
$stmt->execute(['id' => $id]);

echo json_encode(['success' => true]);