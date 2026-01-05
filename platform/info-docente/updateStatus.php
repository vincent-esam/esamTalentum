<?php
session_start();

if (empty($_SESSION['logged_in']) || $_SESSION['role'] !== 2) {
    echo 'Acceso denegado';
    exit;
}
require __DIR__ . '/../../config/database.php';

$idDocente = $_GET['idDocente'];
$status = $_GET['status'];

$sql = "UPDATE docentes SET estado = :status WHERE idDocente = :idDocente";
$stmt = $pdo->prepare($sql);
$stmt->execute(['idDocente' => $idDocente, 'status' => $status]);

header('Location: ./?idDocente=' . $idDocente);