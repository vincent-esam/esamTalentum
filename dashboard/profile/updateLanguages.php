<?php
header('Content-Type: application/json');
session_start();
require '../../config/database.php';
$id = intval($_POST['id'] ?? 0);
$idIdioma = intval($_POST['idioma_id'] ?? 0);
$escritura = intval($_POST['escritura'] ?? 0);
$oral = intval($_POST['oral'] ?? 0);
$lectura = intval($_POST['lectura'] ?? 0);
$escucha = intval($_POST['escucha'] ?? 0);

$stmt = $pdo->prepare("UPDATE idiomas_docente SET idIdioma = :idIdioma, escritura = :escritura, oral = :oral, lectura = :lectura, escucha = :escucha WHERE idIdiomaDocente = :id");
$success = $stmt->execute(['idIdioma' => $idIdioma, 'escritura' => $escritura, 'oral' => $oral, 'lectura' => $lectura, 'escucha' => $escucha, 'id' => $id]);
echo json_encode(['success' => $success]);