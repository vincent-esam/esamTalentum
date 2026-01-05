<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
ini_set('display_errors', '0');
ini_set('log_errors', '1');
session_start();

require __DIR__ . '/../../config/database.php';

function respond(bool $success, string $message = '', array $extra = [], int $code = 200): void {
    http_response_code($code);
    echo json_encode(array_merge(['success' => $success, 'message' => $message], $extra), JSON_UNESCAPED_UNICODE);
    exit;
}

if (empty($_SESSION['logged_in']) || (int)($_SESSION['role'] ?? 0) !== 4) {
    respond(false, 'Acceso denegado', [], 403);
}

$uid = (int)($_SESSION['user_id'] ?? 0);
$id  = (int)($_POST['id'] ?? 0);

$university = trim((string)($_POST['university'] ?? ''));
$degree     = trim((string)($_POST['degree'] ?? ''));
$career     = trim((string)($_POST['career'] ?? ''));
$year       = (string)($_POST['year'] ?? ''); // date (YYYY-MM-DD)

$country_id     = (int)($_POST['country_id'] ?? 0);
$grade_id       = (int)($_POST['grade_id'] ?? 0);
$modalidad_id   = (int)($_POST['modalidad_id'] ?? 0);
$tipoEstudio_id = (int)($_POST['tipoEstudio_id'] ?? 0);

// Opcionales (porque tu componente los manda)
$profession_id  = (int)($_POST['profession_id'] ?? 0);
$university_id  = (int)($_POST['university_id'] ?? 0);

if ($uid <= 0 || $id <= 0) respond(false, 'Datos inválidos', [], 400);

$errors = [];
if ($university === '') $errors[] = 'La universidad es obligatoria.';
if ($degree === '')     $errors[] = 'El nombre del estudio es obligatorio.';
if ($career === '')     $errors[] = 'La carrera es obligatoria.';
if ($year === '')       $errors[] = 'La fecha es obligatoria.';
if ($country_id <= 0)   $errors[] = 'Debes seleccionar un país.';
if ($grade_id <= 0)     $errors[] = 'Debes seleccionar un grado.';
if ($modalidad_id <= 0) $errors[] = 'Debes seleccionar una modalidad.';
if ($tipoEstudio_id <= 0) $errors[] = 'Debes seleccionar un tipo de estudio.';

if ($errors) respond(false, 'Validación', ['errors' => $errors], 422);

try {
    // Verificar pertenencia (tabla intermedia usuarios_estudios)
    $check = $pdo->prepare("
        SELECT 1
        FROM usuarios_estudios
        WHERE idDocente = :uid AND idEstudioSuperior = :id
        LIMIT 1
    ");
    $check->execute(['uid' => $uid, 'id' => $id]);
    if (!$check->fetchColumn()) {
        respond(false, 'No encontrado o sin permiso', [], 404);
    }

    $stmt = $pdo->prepare("
        UPDATE estudiossuperiores
        SET
          universidad   = :universidad,
          nombre        = :nombre,
          carrera       = :carrera,
          fecha         = :fecha,
          idPais        = :idPais,
          idGrado       = :idGrado,
          idModalidad   = :idModalidad,
          idTipoEstudio = :idTipoEstudio,
          idProfesion   = :idProfesion,
          idUniversidad = :idUniversidad,
          updatedAt     = CURRENT_TIMESTAMP
        WHERE idEstudioSuperior = :id
    ");

    $stmt->execute([
        'universidad'   => $university,
        'nombre'        => $degree,
        'carrera'       => $career,
        'fecha'         => $year,
        'idPais'        => $country_id,
        'idGrado'       => $grade_id,
        'idModalidad'   => $modalidad_id,
        'idTipoEstudio' => $tipoEstudio_id,
        'idProfesion'   => ($profession_id > 0 ? $profession_id : null),
        'idUniversidad' => ($university_id > 0 ? $university_id : null),
        'id'            => $id,
    ]);

    respond(true, 'Educación actualizada');

} catch (Throwable $e) {
    error_log("updateEducation error: " . $e->getMessage());
    respond(false, 'Error del servidor', [], 500);
}
