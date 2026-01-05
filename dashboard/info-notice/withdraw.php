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

// Eliminar registro
$stmt = $pdo->prepare(
    "DELETE FROM postulantes_convocatoria
     WHERE idConvocatoria=:c AND idDocente=:d"
);
$stmt->execute(['c' => $idConv, 'd' => $idDoc]);

// Redirigir con mensaje
header("Location: index.php?id={$idConv}&msg=withdrawn");
exit;