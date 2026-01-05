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
        margin: 1rem auto;
        background: rgba(255, 255, 255, 0.15);
        backdrop-filter: blur(8px);
        border-radius: 0.75rem;
        overflow: hidden;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .conv-header img {
        width: 100%;
        height: 400px;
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
        color: var(--text-muted);
    }

    .conv-section {
        margin-bottom: 1.25rem;
    }

    .btn {
        padding: 0.6rem 1.2rem;
        border-radius: 0.4rem;
        text-decoration: none;
        cursor: pointer;
        margin-right: 0.5rem;
        display: inline-block;
    }

    .btn-primary {
        background: var(--primary);
        color: #fff;
    }

    .btn-secondary {
        background: #6c757d;
        color: #fff;
    }

    .btn-danger {
        background: #dc3545;
        color: #fff;
    }

    .btn-danger:hover {
        background: #c82333;
    }

    .btn-open {
        background: #007bff;
        color: #fff;
    }

    .btn-open:hover {
        background: #0056b3;
    }

    .modal-overlay {
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        align-items: center;
        justify-content: center;
        z-index: 1000;
    }

    .modal-large {
        max-width: 600px;
        max-height: 80vh;
        overflow-y: auto;
        color: var(--text-white);
    }

    .modal {
        background: var(--glass-bg);
        backdrop-filter: blur(8px);
        padding: 1.5rem;
        border-radius: 0.5rem;
        position: relative;
        max-width: 500px;
        width: 90%;
        max-height: 90%;
        overflow-y: auto;
    }

    .modal h4 {
        margin-top: 0;
    }

    .close-modal {
        position: absolute;
        top: 0.5rem;
        right: 0.5rem;
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
    }

    .form-group {
        margin-bottom: 1rem;
    }

    .form-group label {
        display: block;
        margin-bottom: 0.3rem;
    }

    .form-group label {
        color: var(--text-white);
    }

    .form-group input,
    .form-group textarea,
    .form-group select {
        width: 96%;
        padding: 0.5rem;
        border: 1px solid var(--glass-border);
        border-radius: 0.3rem;
        background: rgba(255, 255, 255, 0.1);
        color: var(--text-white);
    }

    .form-group textarea {
        height: 70px;
        resize: none;
    }

    .form-group option {
        color: var(--text-main);
    }
    </style>
</head>

<body>
    <?php include __DIR__ . '/../../components/navbarAdmin.php'; ?>
    <?php include __DIR__ . '/../../components/asideAdmin.php';

    $stmt = $pdo->prepare(
        "SELECT c.idConvocatoria, c.titulo, c.imagenPortada, c.perfil, c.requisitos, c.fechaInicio, c.fechaFinal, c.estado, c.formularioExterno, c.idArea, a.nombre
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

    $queryAreas = $pdo->prepare(
        "SELECT idArea, nombre
     FROM areas"
    );
    $queryAreas->execute();
    $areasList = $queryAreas->fetchAll(PDO::FETCH_ASSOC);
    ?>

    <main class="main">
        <button href="./edit.php?id=<?= $id ?>" class="btn btn-edit" id="editBtn">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round" class="edit-icon">
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4" />
                <path d="M13.5 6.5l4 4" />
            </svg>
            Editar
        </button>
        <button href="./delete.php?id=<?= $id ?>" class="btn btn-delete" id="deleteBtn">
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
                <path
                    d="M21.5 6a1 1 0 0 1-.883.993L20.5 7h-.845l-1.231 12.52A2.75 2.75 0 0 1 15.687 22H8.313a2.75 2.75 0 0 1-2.737-2.48L4.345 7H3.5a1 1 0 0 1 0-2h5a3.5 3.5 0 1 1 7 0h5a1 1 0 0 1 1 1Zm-7.25 3.25a.75.75 0 0 0-.743.648L13.5 10v7l.007.102a.75.75 0 0 0 1.486 0L15 17v-7l-.007-.102a.75.75 0 0 0-.743-.648Zm-4.5 0a.75.75 0 0 0-.743.648L9 10v7l.007.102a.75.75 0 0 0 1.486 0L10.5 17v-7l-.007-.102a.75.75 0 0 0-.743-.648ZM12 3.5A1.5 1.5 0 0 0 10.5 5h3A1.5 1.5 0 0 0 12 3.5Z"
                    fill="#212121" />
            </svg>
        </button>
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
                    <p><?= nl2br(htmlspecialchars($conv['requisitos'])) ?></p>
                </div>
                <?php endif; ?>

                <?php if ($conv['formularioExterno']): ?>
                <div class="conv-section">
                    <h4>Llenar este formulario externo</h4>
                    <a href="<?= htmlspecialchars($conv['formularioExterno']) ?>"
                        target="_blank"><?= htmlspecialchars($conv['formularioExterno']) ?></a>
                </div>
                <?php endif; ?>

                <div class="conv-actions">
                    <?php if ($conv['estado'] === 'abierta'): ?>
                    <button id="statusBtn" class="btn btn-danger">Cerrar convocatoria</button>
                    <?php else: ?>
                    <button id="statusBtn" class="btn btn-open">Abrir convocatoria</button>
                    <?php endif; ?>
                </div>
            </div>
        </div>

        <div class="modal-overlay" id="editModal">
            <div class="modal modal-large">
                <button class="close-modal" id="closeEdit">&times;</button>
                <h4>Editar Convocatoria</h4>
                <form id="editForm" enctype="multipart/form-data">
                    <input type="hidden" name="id" value="<?= $conv['idConvocatoria'] ?>">
                    <div class="form-group">
                        <label for="portada">Imagen de Portada</label>
                        <input type="file" id="portada" name="portada" accept="image/*">
                        <?php if ($conv['imagenPortada']): ?>
                        <p>Portada actual:</p>
                        <img id="portadaPreview" src="<?= htmlspecialchars('../../' . $conv['imagenPortada']) ?>"
                            alt="Portada actual"
                            style="width:100%; max-height:200px; object-fit:cover; border-radius:0.3rem;">
                        <?php endif; ?>
                    </div>
                    <div class="form-group"><label>Título</label>
                        <input name="titulo" value="<?= htmlspecialchars($conv['titulo']) ?>">
                    </div>
                    <div class="form-group"><label>Descripción</label>
                        <textarea name="descripcion"><?= htmlspecialchars($conv['perfil']) ?></textarea>
                    </div>
                    <div class="form-group"><label>Requisitos</label>
                        <textarea name="requisitos"><?= htmlspecialchars($conv['requisitos']) ?></textarea>
                    </div>
                    <div class="form-group"><label>Fecha Inicio</label>
                        <input type="date" name="fechaInicio"
                            value="<?= date('Y-m-d', strtotime($conv['fechaInicio'] ?? 'now')) ?>">
                    </div>
                    <div class="form-group"><label>Fecha Final</label>
                        <input type="date" name="fechaFinal"
                            value="<?= date('Y-m-d', strtotime($conv['fechaFinal'])) ?>">
                    </div>
                    <div class="form-group"><label>Área</label>
                        <select name="area">
                            <?php foreach ($areasList as $a): ?>
                            <option value="<?= $a['idArea'] ?>"
                                <?= $a['idArea'] == $conv['idArea'] ? 'selected' : '' ?>>
                                <?= htmlspecialchars($a['nombre']) ?>
                            </option>
                            <?php endforeach; ?>
                        </select>
                    </div>
                    <div class="modal-actions">
                        <button type="button" class="btn" id="cancelEdit">Cancelar</button>
                        <button type="submit" class="btn btn-primary">Guardar</button>
                    </div>
                </form>
            </div>
        </div>

        <div class="modal-overlay" id="statusModal">
            <div class="modal">
                <button class="close-modal" id="closeStatus">&times;</button>
                <h4>Abrir Convocatoria</h4>
                <form id="statusForm">
                    <input type="hidden" name="id" value="<?= $conv['idConvocatoria'] ?>">
                    <div class="form-group">
                        <label>Hasta qué fecha</label>
                        <input type="date" name="fechaFinal" value="<?= date('Y-m-d') ?>" required>
                    </div>
                    <div class="form-group" style="text-align:right;">
                        <button type="button" class="btn" id="cancelStatus">Cancelar</button>
                        <button type="submit" class="btn btn-primary">Guardar</button>
                    </div>
                </form>
            </div>
        </div>

        <div class="modal-overlay" id="deleteModal">
            <div class="modal">
                <button class="close-modal" id="closeDelete">&times;</button>
                <h4>Eliminar Convocatoria</h4>
                <p>¿Estás seguro de eliminar esta convocatoria?</p>
                <div class="form-group" style="text-align:right;">
                    <button type="button" class="btn" id="cancelDelete">Cancelar</button>
                    <button type="button" class="btn btn-danger" id="confirmDelete">Eliminar</button>
                </div>
            </div>
        </div>

        <div class="modal-overlay" id="deleteModal">
            <div class="modal">
                <button class="close-modal" id="closeDelete">&times;</button>
                <h4>Eliminar Convocatoria</h4>
                <p>¿Confirmas eliminar esta convocatoria?</p>
                <div class="modal-actions">
                    <button type="button" class="btn" id="cancelDelete">Cancelar</button>
                    <button type="button" class="btn btn-danger" id="confirmDelete">Eliminar</button>
                </div>
            </div>
            amediv>
    </main>

    <script>
    const editBtn = document.getElementById('editBtn');
    const editModal = document.getElementById('editModal');
    const closeEdit = document.getElementById('closeEdit');
    const cancelEdit = document.getElementById('cancelEdit');
    const editForm = document.getElementById('editForm');

    const statusBtn = document.getElementById('statusBtn');
    const statusModal = document.getElementById('statusModal');
    const closeStatus = document.getElementById('closeStatus');
    const cancelStatus = document.getElementById('cancelStatus');
    const statusForm = document.getElementById('statusForm');

    const deleteBtn = document.getElementById('deleteBtn');
    const deleteModal = document.getElementById('deleteModal');
    const closeDelete = document.getElementById('closeDelete');
    const cancelDelete = document.getElementById('cancelDelete');
    const confirmDelete = document.getElementById('confirmDelete');

    // Edit
    editBtn.addEventListener('click', () => editModal.style.display = 'flex');
    closeEdit.addEventListener('click', () => editModal.style.display = 'none');
    cancelEdit.addEventListener('click', () => editModal.style.display = 'none');
    editModal.addEventListener('click', e => {
        if (e.target === editModal) editModal.style.display = 'none';
    });
    editForm.addEventListener('submit', e => {
        e.preventDefault();
        const data = new FormData(editForm);
        fetch('edit.php', {
                method: 'POST',
                body: data
            })
            .then(r => r.json()).then(j => {
                if (j.success) location.reload();
                else alert(j.message);
            })
            .catch(console.error);
    });

    if (statusBtn && '<?= $conv['estado'] ?>' === 'cerrada') {
        statusBtn.addEventListener('click', () => statusModal.style.display = 'flex');
    } else if (statusBtn) {
        statusBtn.addEventListener('click', () => {
            if (confirm('¿Cerrar convocatoria ahora?')) {
                fetch('handleStatus.php', {
                    method: 'POST',
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded"
                    },
                    body: `id=<?= $conv['idConvocatoria'] ?>&action=cerrar`
                }).then(r => r.json()).then(j => {
                    if (j.success) location.reload();
                });
            }
        });
    }

    closeStatus.addEventListener('click', () => statusModal.style.display = 'none');
    cancelStatus.addEventListener('click', () => statusModal.style.display = 'none');
    statusModal.addEventListener('click', e => {
        if (e.target === statusModal) statusModal.style.display = 'none';
    });

    statusForm.addEventListener('submit', e => {
        e.preventDefault();
        const data = new FormData(statusForm);
        data.append('action', 'abrir');
        fetch('handleStatus.php', {
                method: 'POST',
                body: data
            })
            .then(r => r.json()).then(j => {
                if (j.success) location.reload();
                else alert(j.message);
            });
    });

    // Delete
    deleteBtn.addEventListener('click', () => deleteModal.style.display = 'flex');
    closeDelete.addEventListener('click', () => deleteModal.style.display = 'none');
    cancelDelete.addEventListener('click', () => deleteModal.style.display = 'none');
    deleteModal.addEventListener('click', e => {
        if (e.target === deleteModal) deleteModal.style.display = 'none';
    });
    confirmDelete.addEventListener('click', () => {
        fetch('delete.php?id=<?= $id ?>')
            .then(() => location.href = 'index.php')
            .catch(console.error);
    });

    const portadaInput = document.getElementById('portada');
    const portadaPreview = document.getElementById('portadaPreview');
    if (portadaInput && portadaPreview) {
        portadaInput.addEventListener('change', e => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = ev => {
                portadaPreview.src = ev.target.result;
            };
            reader.readAsDataURL(file);
        });
    }
    </script>
</body>

</html>