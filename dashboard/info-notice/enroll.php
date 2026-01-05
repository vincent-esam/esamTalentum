<?php
session_start();
require __DIR__ . '/../../config/database.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST' || empty($_SESSION['logged_in']) || $_SESSION['role'] !== 4) {
    header('Location: ../notices/');
    exit;
}

$idConv = intval($_POST['idConvocatoria'] ?? 0);
$idDoc = intval($_SESSION['user_id']);

if ($idConv <= 0) {
    header("Location: apply.php?id={$idConv}&error=invalid");
    exit;
}

// Verificar que no exista ya
$check = $pdo->prepare("SELECT 1 FROM postulantes_convocatoria WHERE idConvocatoria=:c AND idDocente=:d");
$check->execute(['c' => $idConv, 'd' => $idDoc]);
if ($check->fetch()) {
    header("Location: index.php?id={$idConv}&msg=exists");
    exit;
}

// Insertar postulación
$stmt = $pdo->prepare(
    "INSERT INTO postulantes_convocatoria (idConvocatoria, idDocente, fechaPostulacion)
     VALUES (:c, :d, NOW())"
);
$stmt->execute(['c' => $idConv, 'd' => $idDoc]);

$notifStmt = $pdo->prepare(
    "INSERT INTO notificaciones (idConvocatoria, idDocente, fechaNotificacion, estado, idTipoNotificaciones)
     VALUES (:c, :d, NOW(), 'pendiente', :t)"
);
$notifStmt->execute(['c' => $idConv, 'd' => $idDoc, 't' => 1]);

// Redirigir con éxito
header("Location: index.php?id={$idConv}&msg=applied");
exit;