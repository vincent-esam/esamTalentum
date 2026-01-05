<?php
session_start();
if (empty($_SESSION['logged_in']) || $_SESSION['role'] !== 4) {
    exit('Acceso denegado');
}
require __DIR__ . '/../../config/database.php';

$id = intval($_POST['fileId'] ?? 0);
if ($id <= 0)
    exit('ID inválido');

// 1) Buscar ruta
$stmt = $pdo->prepare("SELECT ruta_archivo, nombre_archivo FROM archivos_docentes WHERE id_ad = :id");
$stmt->execute(['id' => $id]);
$file = $stmt->fetch(PDO::FETCH_ASSOC);
if ($file) {
    // 2) Borrar registro
    $pdo->prepare("DELETE FROM archivos_docentes WHERE id_ad = :id")->execute(['id' => $id]);
    // 3) Borrar archivo físico
    $path = __DIR__ . '/../../' . ltrim($file['ruta_archivo'], '/') . '/' . $file['nombre_archivo'];
    if (is_file($path))
        unlink($path);
}

// Redirigir de vuelta
header('Location: index.php');