<?php
session_start();
require __DIR__ . '/../../config/database.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST' || empty($_SESSION['logged_in']) || $_SESSION['role'] !== 4) {
    header('Location: ./');
    exit;
}

$notifStmt = $pdo->prepare(
    "UPDATE notificaciones SET estado = 'leido' WHERE idDocente = :uid"
);
$notifStmt->execute(['uid' => $_SESSION['user_id']]);

header('Location: ./');
exit;