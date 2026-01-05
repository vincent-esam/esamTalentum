<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Subir archivos | Sistema Académico - Docentes ESAM</title>
    <link rel="stylesheet" href="../../styles/dashboard.css">
    <style>
    .upload-section {
        margin-bottom: 2rem;
    }

    .upload-section h3 {
        margin-bottom: 0.5rem;
    }

    .file-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.4rem 0;
        border-bottom: 1px solid #eee;
    }

    .file-item a {
        color: #007bff;
        text-decoration: none;
    }

    .file-item small {
        color: #666;
        font-size: 0.85rem;
        margin-left: 1rem;
    }

    .file-actions {
        display: flex;
        gap: 0.5rem;
    }

    .file-actions button {
        background: none;
        border: none;
        cursor: pointer;
    }

    .btn-upload {
        margin-top: 0.5rem;
    }

    /* Modal drag & drop */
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
    }

    .modal-upload {
        background: #fff;
        padding: 1.5rem;
        border-radius: 0.5rem;
        width: 90%;
        max-width: 500px;
    }

    .drop-zone {
        border: 2px dashed #ccc;
        border-radius: 0.5rem;
        padding: 2rem;
        text-align: center;
        color: #666;
        cursor: pointer;
    }

    .drop-zone.dragover {
        background: #f0f0f0;
        border-color: #007bff;
    }

    .drop-zone p {
        margin: 0;
    }

    .upload-actions {
        display: flex;
        justify-content: flex-end;
        gap: 1rem;
        margin-top: 1rem;
    }
    </style>
</head>

<body>
    <?php include '../../components/navbar.php'; ?>
    <?php include '../../components/aside.php';

    $queryArchivos = "SELECT tipo FROM tipo_archivo ORDER BY tipo";
    $queryArchivos = $pdo->prepare($queryArchivos);
    $queryArchivos->execute();
    $typeFiles = $queryArchivos->fetchAll(PDO::FETCH_COLUMN, 0);

    $sql = "
    SELECT ad.id_ad, ad.nombre_archivo, ad.ruta_archivo, ad.updatedAt, ad.idTipo_archivo, ta.tipo
    FROM archivos_docentes ad
    JOIN tipo_archivo ta ON ad.idTipo_archivo = ta.id_ta
    WHERE ad.idDocente = :uid
    ORDER BY ad.updatedAt DESC
    ";
    $stmt = $pdo->prepare($sql);
    $stmt->execute(['uid' => $user_id]);
    $allFiles = $stmt->fetchAll(PDO::FETCH_ASSOC);

    $filesByType = [];
    foreach ($typeFiles as $tipo) {
        $filesByType[$tipo] = [];
    }
    foreach ($allFiles as $file) {
        $cat = $file['tipo'];
        if (isset($filesByType[$cat])) {
            $filesByType[$cat][] = $file;
        }
    }
    ?>

    <main class="main">
        <h1>Tus archivos</h1>
        <p>Sube tus documentos de respaldo en esta sección, los administradores lo revisarán junto con tu perfil para
            validar tu trayectoria y contratarte como docente.</p>

        <?php foreach ($typeFiles as $tipo): ?>
        <div class="upload-section">
            <h3><?= htmlspecialchars($tipo) ?></h3>

            <?php if (empty($filesByType[$tipo])): ?>
            <p>No hay archivos subidos</p>
            <?php else: ?>
            <?php foreach ($filesByType[$tipo] as $file): ?>
            <div class="file-item">
                <div>
                    <a href="../../<?= ltrim(htmlspecialchars($file['ruta_archivo']), '/') ?>" target="_blank">
                        <?= htmlspecialchars($file['nombre_archivo']) ?>
                    </a>
                    <small>Subido el <?= date('d/m/Y, H:i', strtotime($file['updatedAt'])) ?></small>
                </div>
                <div class="file-actions">
                    <a href="<?= '../../' . htmlspecialchars($file['ruta_archivo']) ?>" download
                        title="Descargar <?= htmlspecialchars($file['nombre_archivo']) ?>"
                        class="btn-action btn-download">
                        ⬇️
                    </a>
                    <button type="button" class="btn-edit" data-id="<?= $file['id_ad'] ?>"
                        data-name="<?= htmlspecialchars($file['nombre_archivo'], ENT_QUOTES) ?>"
                        data-tipo="<?= htmlspecialchars($file['tipo'], ENT_QUOTES) ?>">✏️</button>

                    <form action="deleteFile.php" method="POST" onsubmit="return confirm('¿Eliminar este archivo?');">
                        <input type="hidden" name="fileId" value="<?= $file['id_ad'] ?>">
                        <button type="submit" title="Eliminar">🗑️</button>
                    </form>
                </div>
            </div>
            <?php endforeach; ?>
            <?php endif; ?>

            <button type="button" class="btn btn-primary btn-upload" data-tipo="<?= htmlspecialchars($tipo) ?>">
                Subir <?= htmlspecialchars($tipo) ?>
            </button>
        </div>
        <?php endforeach; ?>
    </main>

    <div class="modal-overlay" id="uploadModal">
        <div class="modal-upload">
            <h4 id="modalTitle">Subir archivo</h4>
            <!-- Container para upload o edit -->
            <div id="uploadArea">
                <div class="drop-zone" id="dropZone">
                    <p>Arrastra el archivo o haz clic</p>
                </div>
                <input type="file" id="fileInput" style="display:none;">
            </div>
            <div id="editArea" style="display:none;" class="modal-small">
                <p>Archivo actual: <strong id="currentName"></strong></p>
                <div class="drop-zone" id="editDropZone">
                    <p>Arrastra el nuevo archivo o haz clic</p>
                </div>
                <input type="file" id="editFileInput" style="display:none;">
            </div>
            <div class="upload-actions">
                <button class="btn" id="cancelModal">Cancelar</button>
                <button class="btn btn-primary" id="confirmBtn" disabled>Subir</button>
            </div>
        </div>
    </div>

    <script>
    const modal = document.getElementById('uploadModal');
    const title = document.getElementById('modalTitle');
    const uploadArea = document.getElementById('uploadArea');
    const editArea = document.getElementById('editArea');
    const confirmBtn = document.getElementById('confirmBtn');
    const cancelModal = document.getElementById('cancelModal');
    let mode = 'upload';
    let currentId = 0;
    let currentTipo = '';
    let selected = null;

    // Upload elements
    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('fileInput');
    // Edit elements
    const currentName = document.getElementById('currentName');
    const editDropZone = document.getElementById('editDropZone');
    const editFileInput = document.getElementById('editFileInput');

    function openUpload(tipo) {
        mode = 'upload';
        currentTipo = tipo;
        title.textContent = `Subir ${tipo}`;
        uploadArea.style.display = '';
        editArea.style.display = 'none';
        confirmBtn.textContent = 'Subir';
        confirmBtn.disabled = true;
        selected = null;
        dropZone.querySelector('p').textContent = 'Arrastra o haz clic';
        modal.style.display = 'flex';
    }

    function openEdit(id, name, tipo) {
        mode = 'edit';
        currentId = id;
        currentTipo = tipo;
        title.textContent = 'Reemplazar archivo';
        uploadArea.style.display = 'none';
        editArea.style.display = '';
        currentName.textContent = name;
        confirmBtn.textContent = 'Guardar';
        confirmBtn.disabled = true;
        selected = null;
        editDropZone.querySelector('p').textContent = 'Arrastra o haz clic';
        modal.style.display = 'flex';
    }
    cancelModal.onclick = () => modal.style.display = 'none';
    modal.onclick = e => {
        if (e.target === modal) modal.style.display = 'none';
    };

    // attach upload triggers
    document.querySelectorAll('.btn-upload').forEach(btn => btn.onclick = () => openUpload(btn.dataset.tipo));
    // attach edit triggers
    document.querySelectorAll('.btn-edit').forEach(btn => btn.onclick = () => openEdit(btn.dataset.id, btn.dataset.name,
        btn.dataset.tipo));

    // common confirm handler
    confirmBtn.onclick = () => {
        if (mode === 'upload') {
            const fd = new FormData();
            fd.append('file', selected);
            fd.append('tipo', currentTipo);
            fd.append('user_id', <?= json_encode($user_id) ?>);
            fetch('upload.php', {
                method: 'POST',
                body: fd
            }).then(r => r.json()).then(j => j.success ? location.reload() : alert(j.message));
        } else {
            const fd = new FormData();
            fd.append('file', selected);
            fd.append('fileId', currentId);
            fetch('editFile.php', {
                method: 'POST',
                body: fd
            }).then(r => r.json()).then(j => j.success ? location.reload() : alert(j.message));
        }
    };

    // drop & click handlers factory
    function makeDrop(drop, input) {
        drop.onclick = () => input.click();
        drop.ondragover = e => {
            e.preventDefault();
            drop.classList.add('dragover');
        };
        drop.ondragleave = () => drop.classList.remove('dragover');
        drop.ondrop = e => {
            e.preventDefault();
            drop.classList.remove('dragover');
            selected = e.dataTransfer.files[0];
            drop.querySelector('p').textContent = selected.name;
            confirmBtn.disabled = false;
        };
        input.onchange = () => {
            if (input.files.length) {
                selected = input.files[0];
                drop.querySelector('p').textContent = selected.name;
                confirmBtn.disabled = false;
            }
        };
    }
    makeDrop(dropZone, fileInput);
    makeDrop(editDropZone, editFileInput);
    </script>
</body>

</html>