<?php
header('Content-Type: application/json');
session_start();
require '../../config/database.php';
$id = intval($_POST['id'] ?? 0);
$publicacion = $_POST['publicacion'];
$editorial = $_POST['editorial'];
$idTipoPublicacion = intval($_POST['tipoPublicacion_id'] ?? 0);
$idPais = intval($_POST['pais_id'] ?? 0);
$fecha = $_POST['fecha'];

$stmt = $pdo->prepare("UPDATE produccionesintelectuales SET nombre = :publicacion, enlaceEditorial = :editorial, idTipoPublicacion = :idTipoPublicacion, idPais = :idPais, fecha = :fecha WHERE idProduccionIntelectual = :id");
$success = $stmt->execute(['publicacion' => $publicacion, 'editorial' => $editorial, 'idTipoPublicacion' => $idTipoPublicacion, 'idPais' => $idPais, 'fecha' => $fecha, 'id' => $id]);

echo json_encode(['success' => true]);