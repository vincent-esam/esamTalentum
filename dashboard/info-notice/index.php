<?php

$id = $_GET['id'];
?>
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Convocatoria | Sistema Académico - Docentes ESAM</title>
    <link rel="stylesheet" href="../../styles/dashboard.css">
    <style>
    .conv-detail {
        max-width: 800px;
        margin: 0.5rem auto;
        background: rgba(255, 255, 255, 0.15);
        backdrop-filter: blur(8px);
        border-radius: 0.75rem;
        overflow: hidden;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .conv-header img {
        width: 100%;
        height: 550px;
        object-fit: cover;
    }

    .conv-content {
        padding: 1.5rem;
    }

    .conv-content h2 {
        margin-top: 0;
        font-size: 1.7rem;
        text-transform: uppercase;
    }

    .conv-dates {
        margin: 1rem 0;
        font-size: 0.95rem;
        color: var(--text-muted, #7a7a7a);
    }

    .conv-section {
        margin-bottom: 1.25rem;
    }

    .btn-apply {
        display: inline-block;
        padding: 0.6rem 1.2rem;
        background-color: var(--primary, #007bff);
        color: #fff;
        border-radius: 0.4rem;
        text-decoration: none;
        transition: background-color 0.2s;
        cursor: pointer;
        border: #0056b3;
    }

    .btn-apply:hover {
        background-color: #0056b3;
    }
    </style>
</head>

<body>
    <?php include __DIR__ . '/../../components/navbar.php'; ?>
    <?php include __DIR__ . '/../../components/aside.php';

    $stmt = $pdo->prepare(
        "SELECT c.titulo, c.imagenPortada, c.perfil, c.requisitos, c.fechaInicio, c.fechaFinal, c.estado, c.formularioExterno, c.idArea, a.nombre
     FROM convocatorias c
     JOIN areas a ON c.idArea = a.idArea
     WHERE c.idConvocatoria = :id"
    );
    $stmt->execute(['id' => $id]);
    $conv = $stmt->fetch(PDO::FETCH_ASSOC);

    $user_id = $_SESSION['user_id'];
    $appStmt = $pdo->prepare(
        "SELECT fechaPostulacion
     FROM postulantes_convocatoria
     WHERE idConvocatoria = :id AND idDocente = :uid"
    );
    $appStmt->execute(['id' => $id, 'uid' => $user_id]);
    $appData = $appStmt->fetch(PDO::FETCH_ASSOC);
    $hasApplied = $appData !== false;
    $postDate = $hasApplied ? $appData['fechaPostulacion'] : null;
    ?>

    <main class="main">
        <div class="conv-detail">
            <div class="conv-header">
                <img src="<?= htmlspecialchars('../../' . $conv['imagenPortada']) ?>"
                    alt="<?= htmlspecialchars($conv['titulo']) ?>">
            </div>
            <div class="conv-content">
                <h2><?= htmlspecialchars($conv['titulo']) ?></h2>
                <div class="conv-dates">
                    <strong>Inicio:</strong> <?= date('d/m/Y', strtotime($conv['fechaInicio'])) ?>
                    &nbsp;|&nbsp;
                    <strong>Fin:</strong> <?= date('d/m/Y', strtotime($conv['fechaFinal'])) ?>
                </div>

                <?php if ($conv['perfil']): ?>
                <div class="conv-section">
                    <h4>Perfil</h4>
                    <p><?= nl2br(htmlspecialchars($conv['perfil'])) ?></p>
                </div>
                <?php endif; ?>

                <?php if ($conv['nombre']): ?>
                <div class="conv-section">
                    <h4>Area</h4>
                    <p><?= nl2br(htmlspecialchars($conv['nombre'])) ?></p>
                </div>
                <?php endif; ?>

                <?php if ($conv['requisitos']): ?>
                <div class="conv-section">
                    <h4>Requisitos</h4>
                    <ul>
                        <?php foreach (explode("\n", $conv['requisitos']) as $req): ?>
                        <?php if (trim($req)): ?>
                        <li><?= htmlspecialchars(trim($req)) ?></li><?php endif; ?>
                        <?php endforeach; ?>
                    </ul>
                </div>
                <?php endif; ?>

                <?php if ($conv['formularioExterno']): ?>
                <div class="conv-section">
                    <h4>Llenar este formulario externo</h4>
                    <a href="<?= htmlspecialchars($conv['formularioExterno']) ?>"
                        target="_blank"><?= htmlspecialchars($conv['formularioExterno']) ?></a>
                </div>
                <?php endif; ?>

                <?php if ($conv['estado'] === 'abierta'): ?>
                <?php if (!$hasApplied): ?>
                <form action="enroll.php" method="POST">
                    <input type="hidden" name="idConvocatoria" value="<?= $id ?>">
                    <button type="submit" class="btn-apply">Postularme</button>
                </form>
                <?php else: ?>
                <p><em>Ya te postulaste el <?= date('d/m/Y H:i', strtotime($postDate)) ?>.</em></p>
                <form action="withdraw.php" method="POST"
                    onsubmit="return confirm('¿Deseas cancelar tu postulación?');">
                    <input type="hidden" name="idConvocatoria" value="<?= $id ?>">
                    <button type="submit" class="btn btn-secondary">Quitar postulación</button>
                </form>
                <?php endif; ?>
                <?php else: ?>
                <p><em>Convocatoria cerrada.</em></p>
                <?php endif; ?>
            </div>
        </div>
    </main>
</body>

</html>