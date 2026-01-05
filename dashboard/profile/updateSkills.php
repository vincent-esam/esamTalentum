<?php
header('Content-Type: application/json');
session_start();
require '../../config/database.php';
$id = intval($_POST['id'] ?? 0);
$skill = trim($_POST['skill'] ?? '');
$stmt = $pdo->prepare("UPDATE habilidadesblandas SET habilidad = :skill WHERE idHabilidadBlanda = :id");
$success = $stmt->execute(['skill' => $skill, 'id' => $id]);
echo json_encode(['success' => $success]);