<?php
header('Content-Type: application/json');
session_start();
require __DIR__ . '/../../../config/database.php';

if (empty($_SESSION['logged_in']) || $_SESSION['role'] !== 2) {
    header('Location: ../../login/');
    exit;
}

$id = intval($_GET['id'] ?? 0);
if ($id <= 0) {
    header('Location: index.php');
    exit;
}
$del = $pdo->prepare("DELETE FROM convocatorias WHERE idConvocatoria = :id");
$del->execute(['id' => $id]);
header('Location: index.php?deleted=1');
exit;