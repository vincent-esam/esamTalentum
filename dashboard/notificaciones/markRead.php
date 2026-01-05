<?php
session_start();
if (empty($_SESSION['logged_in']) || $_SESSION['role'] !== 2) {
    header('Location: ../../login/');
    exit;
}

require __DIR__ . '/../config/database.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $notifId = intval($_POST['notif_id']);
    $stmt = $pdo->prepare("UPDATE notificaciones SET estado = 'leida' WHERE idNotificacion = :id");
    $stmt->execute(['id' => $notifId]);
    header('Location: ./');
    exit;
}
?>