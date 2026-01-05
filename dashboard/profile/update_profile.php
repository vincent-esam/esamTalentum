<?php
header('Content-Type: application/json; charset=utf-8');
ini_set('display_errors', '0');
ini_set('log_errors', '1');
session_start();
// Verificar autenticación
if (empty($_SESSION['logged_in']) || $_SESSION['role'] !== 4) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'No autorizado']);
    exit;
}
require __DIR__ . '/../../config/database.php';

// Configurar cabeceras para respuesta JSON
header('Content-Type: application/json');

// Verificar que sea una petición POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Método no permitido']);
    exit;
}

// Obtener y sanitizar datos
$user_id = $_POST['user_id'] ?? $_SESSION['user_id'];
$nombres = trim($_POST['nombres'] ?? '');
$apellidoPaterno = trim($_POST['apellidoPaterno'] ?? '');
$apellidoMaterno = trim($_POST['apellidoMaterno'] ?? '');
$correo = trim($_POST['correo'] ?? '');
$ciudadRadicacion = trim($_POST['ciudadRadicacion'] ?? '');
$numeroDocumento = trim($_POST['numeroDocumento'] ?? '');
$extension = trim($_POST['extension'] ?? '');
$direccion = trim($_POST['direccion'] ?? '');
$telefono = trim($_POST['telefono'] ?? '');
$idPais = $_POST['idPais'] ?? null;
$fechaNacimiento = $_POST['fechaNacimiento'] ?? null;
$genero = $_POST['genero'] ?? null;
$facturacion = isset($_POST['facturacion']) && $_POST['facturacion'] == '1' ? 1 : 0;

// Validaciones básicas
$errors = [];

if (empty($nombres)) $errors[] = 'El nombre es obligatorio';
if (empty($apellidoPaterno)) $errors[] = 'El apellido paterno es obligatorio';
if (empty($correo)) $errors[] = 'El correo electrónico es obligatorio';
if (empty($telefono)) $errors[] = 'El teléfono es obligatorio';

if (!filter_var($correo, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Correo electrónico no válido';
}

if (!empty($errors)) {
    echo json_encode(['success' => false, 'message' => implode(', ', $errors)]);
    exit;
}

try {
    // Manejo de la imagen (si se subió)
    $fotoNombre = null;
    
    if (isset($_FILES['fotografia']) && $_FILES['fotografia']['error'] === UPLOAD_ERR_OK) {
        $file = $_FILES['fotografia'];
        
        // Validar tipo de archivo
        $allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
        $fileType = $file['type'];
        
        if (!in_array($fileType, $allowedTypes)) {
            echo json_encode(['success' => false, 'message' => 'Formato de imagen no permitido. Use JPG, PNG o GIF']);
            exit;
        }
        
        // Validar tamaño (max 2MB)
        if ($file['size'] > 2 * 1024 * 1024) {
            echo json_encode(['success' => false, 'message' => 'La imagen debe ser menor a 2MB']);
            exit;
        }
        
        // Generar nombre único
        $extensionFile = pathinfo($file['name'], PATHINFO_EXTENSION);
        $fotoNombre = 'perfil_' . $user_id . '_' . time() . '.' . $extensionFile;
        $uploadPath = '../uploads/perfiles/' . $fotoNombre;
        
        // Crear directorio si no existe
        if (!is_dir('../uploads/perfiles/')) {
            mkdir('../uploads/perfiles/', 0777, true);
        }
        
        // Mover archivo
        if (move_uploaded_file($file['tmp_name'], $uploadPath)) {
            // Si hay una foto anterior, eliminarla (opcional)
            $stmt = $pdo->prepare("SELECT fotografia FROM usuarios WHERE id = ?");
            $stmt->execute([$user_id]);
            $fotoAntigua = $stmt->fetchColumn();
            
            if ($fotoAntigua && $fotoAntigua != 'perfil-docente-pordefecto.png' && file_exists('../uploads/perfiles/' . $fotoAntigua)) {
                @unlink('../uploads/perfiles/' . $fotoAntigua);
            }
        } else {
            echo json_encode(['success' => false, 'message' => 'Error al subir la imagen']);
            exit;
        }
    }
    
    // Preparar consulta SQL - solo actualizar foto si se subió nueva
    if ($fotoNombre) {
        $sql = "UPDATE usuarios SET 
                nombres = :nombres,
                apellidoPaterno = :apellidoPaterno,
                apellidoMaterno = :apellidoMaterno,
                correo = :correo,
                ciudadRadicacion = :ciudadRadicacion,
                numeroDocumento = :numeroDocumento,
                extension = :extension,
                direccion = :direccion,
                telefono = :telefono,
                idPais = :idPais,
                fechaNacimiento = :fechaNacimiento,
                genero = :genero,
                facturacion = :facturacion,
                fotografia = :fotografia
                WHERE id = :id";
    } else {
        $sql = "UPDATE usuarios SET 
                nombres = :nombres,
                apellidoPaterno = :apellidoPaterno,
                apellidoMaterno = :apellidoMaterno,
                correo = :correo,
                ciudadRadicacion = :ciudadRadicacion,
                numeroDocumento = :numeroDocumento,
                extension = :extension,
                direccion = :direccion,
                telefono = :telefono,
                idPais = :idPais,
                fechaNacimiento = :fechaNacimiento,
                genero = :genero,
                facturacion = :facturacion
                WHERE id = :id";
    }
    
    $stmt = $pdo->prepare($sql);
    
    // Parámetros
    $params = [
        ':nombres' => $nombres,
        ':apellidoPaterno' => $apellidoPaterno,
        ':apellidoMaterno' => $apellidoMaterno,
        ':correo' => $correo,
        ':ciudadRadicacion' => $ciudadRadicacion,
        ':numeroDocumento' => $numeroDocumento,
        ':extension' => $extension,
        ':direccion' => $direccion,
        ':telefono' => $telefono,
        ':idPais' => $idPais,
        ':fechaNacimiento' => $fechaNacimiento ?: null,
        ':genero' => $genero,
        ':facturacion' => $facturacion,
        ':id' => $user_id
    ];
    
    if ($fotoNombre) {
        $params[':fotografia'] = $fotoNombre;
    }
    
    // Ejecutar actualización
    if ($stmt->execute($params)) {
        // Actualizar datos de sesión
        $_SESSION['user_name'] = trim($nombres . ' ' . $apellidoPaterno . ' ' . $apellidoMaterno);
        
        echo json_encode([
            'success' => true, 
            'message' => 'Perfil actualizado correctamente',
            'redirect' => '../../dashboard/profile/index.php'
        ]);
    } else {
        echo json_encode([
            'success' => false, 
            'message' => 'Error al actualizar el perfil. No se realizaron cambios.'
        ]);
    }
    
} catch (PDOException $e) {
    error_log("Error actualizando perfil: " . $e->getMessage());
    echo json_encode([
        'success' => false, 
        'message' => 'Error del servidor. Intente nuevamente.'
    ]);
}
?>