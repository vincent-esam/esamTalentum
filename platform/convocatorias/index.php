<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Admin: Convocatorias | Sistema Académico</title>
    <link rel="stylesheet" href="../../styles/dashboard.css">
    <style>
    .filter-form {
        display: flex;
        flex-wrap: wrap;
        gap: 1rem;
        margin-bottom: 1.5rem;
    }

    .filter-form .form-group {
        display: flex;
        flex-direction: column;
    }

    .filter-form input,
    .filter-form select {
        padding: 0.5rem;
        border: 1px solid var(--glass-border);
        border-radius: 0.5rem;
        background: var(--glass-bg);
        color: var(--text-main);
    }

    .conv-table {
        width: 100%;
        border-collapse: collapse;
    }

    .conv-thumb {
        width: 40px;
        height: 40px;
        object-fit: cover;
        border-radius: 0.25rem;
    }

    .conv-table th,
    .conv-table td {
        padding: 0.75rem;
        border-bottom: 1px solid var(--glass-border);
        text-align: left;
    }

    .conv-table th {
        background: rgba(255, 255, 255, 0.1);
    }

    .actions a {
        margin-right: 0.5rem;
        font-size: 0.9rem;
        text-decoration: none;
        color: var(--primary);
    }

    .actions a.delete {
        color: var(--danger);
    }

    .btn-create {
        margin-left: auto;
        background-color: rgb(241, 220, 22);
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .btn-create svg {
        width: 17px;
        height: 17px;
        vertical-align: middle;
        margin-right: 0.3rem;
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

    .modal {
        background: var(--glass-bg);
        backdrop-filter: blur(8px);
        padding: 1.5rem;
        border-radius: 0.5rem;
        width: 90%;
        max-width: 500px;
        position: relative;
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
        font-size: 1.2rem;
        cursor: pointer;
    }

    .form-group {
        margin-bottom: 1rem;
    }

    .form-group label {
        display: block;
        margin-bottom: 0.3rem;
    }

    .form-group input[type="text"],
    .form-group input[type="date"],
    .form-group textarea,
    .form-group select {
        width: 96%;
        padding: 0.5rem;
        border: 1px solid var(--glass-border);
        border-radius: 0.3rem;
        background: rgba(255, 255, 255, 0.1);
        color: var(--text-main);
    }
    </style>
    </style>
</head>

<body>
    <?php include __DIR__ . '/../../components/navbarAdmin.php'; ?>
    <?php include __DIR__ . '/../../components/asideAdmin.php';
    $areasStmt = $pdo->query("SELECT idArea, nombre FROM areas ORDER BY nombre");
    $areasList = $areasStmt->fetchAll(PDO::FETCH_ASSOC);

    $q = trim($_GET['q'] ?? '');
    $status = $_GET['status'] ?? 'all';
    $area = intval($_GET['area'] ?? 0);

    $sql = "SELECT c.idConvocatoria, c.titulo, c.imagenPortada, c.fechaInicio, c.fechaFinal, a.nombre
              FROM convocatorias c
         LEFT JOIN areas a ON c.idArea = a.idArea
             WHERE 1=1";

    $querySectores = "SELECT idSector, nombre FROM sectores ORDER BY nombre";
    $stmtSectores = $pdo->query($querySectores);
    $sectoresList = $stmtSectores->fetchAll(PDO::FETCH_ASSOC);

    $params = [];

    // Filtro búsqueda
    if ($q !== '') {
        $sql .= " AND c.titulo LIKE :q";
        $params['q'] = "%$q%";
    }

    // Filtro estado
    $today = date('Y-m-d');
    if ($status === 'current') {
        $sql .= " AND c.fechaInicio <= :today AND c.fechaFinal >= :today";
        $params['today'] = $today;
    } elseif ($status === 'past') {
        $sql .= " AND c.fechaFinal < :today";
        $params['today'] = $today;
    }

    // Filtro área
    if ($area > 0) {
        $sql .= " AND c.idArea = :area";
        $params['area'] = $area;
    }

    $sql .= " ORDER BY c.fechaInicio DESC";
    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $convocatorias = $stmt->fetchAll(PDO::FETCH_ASSOC);
    ?>

    <main class="main">
        <h2>Administrar Convocatorias</h2>

        <form method="GET" class="filter-form">
            <div class="form-group">
                <label for="q">Buscar</label>
                <input type="text" id="q" name="q" value="<?= htmlspecialchars($q) ?>" placeholder="Título">
            </div>
            <div class="form-group">
                <label for="status">Estado</label>
                <select id="status" name="status">
                    <option value="all" <?= $status === 'all' ? 'selected' : '' ?>>Todas</option>
                    <option value="current" <?= $status === 'current' ? 'selected' : '' ?>>Actuales</option>
                    <option value="past" <?= $status === 'past' ? 'selected' : '' ?>>Pasadas</option>
                </select>
            </div>
            <div class="form-group">
                <label for="area">Área</label>
                <select id="area" name="area">
                    <option value="0">Todas</option>
                    <?php foreach ($areasList as $ar): ?>
                    <option value="<?= $ar['idArea'] ?>" <?= $area === $ar['idArea'] ? 'selected' : '' ?>>
                        <?= htmlspecialchars($ar['nombre']) ?>
                    </option>
                    <?php endforeach; ?>
                </select>
            </div>
            <div class="form-group" style="align-self:flex-end;">
                <button type="submit" class="btn btn-primary">Filtrar</button>
            </div>
            <button type="button" class="btn btn-primary btn-create" id="createBtn">
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                    <path
                        d="M11.883 3.007 12 3a1 1 0 0 1 .993.883L13 4v7h7a1 1 0 0 1 .993.883L21 12a1 1 0 0 1-.883.993L20 13h-7v7a1 1 0 0 1-.883.993L12 21a1 1 0 0 1-.993-.883L11 20v-7H4a1 1 0 0 1-.993-.883L3 12a1 1 0 0 1 .883-.993L4 11h7V4a1 1 0 0 1 .883-.993L12 3l-.117.007Z"
                        fill="#212121" />
                </svg>
                Nueva Convocatoria
            </button>
        </form>

        <?php if (empty($convocatorias)): ?>
        <p>No se encontraron convocatorias.</p>
        <?php else: ?>
        <table class="conv-table">
            <thead>
                <tr>
                    <th>Título</th>
                    <th>Área</th>
                    <th>Inicio</th>
                    <th>Fin</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
                <?php foreach ($convocatorias as $c): ?>
                <tr>
                    <td><img src="<?= htmlspecialchars('../../' . ltrim($c['imagenPortada'], '/')) ?>" alt="Portada"
                            class="conv-thumb"><span
                            style="margin-left: 0.7rem; "><?= htmlspecialchars($c['titulo']) ?></span></td>
                    <td><?= htmlspecialchars($c['nombre'] ?? '—') ?></td>
                    <td><?= date('d/m/Y', strtotime($c['fechaInicio'])) ?></td>
                    <td><?= date('d/m/Y', strtotime($c['fechaFinal'])) ?></td>
                    <td class="actions">
                        <a href="info.php?id=<?= $c['idConvocatoria'] ?>">Ver detalles</a>
                        <a href="postulantes.php?id=<?= $c['idConvocatoria'] ?>">Ver Postulantes</a>
                    </td>
                </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
        <?php endif; ?>
        <div class="modal-overlay" id="createModal">
            <div class="modal">
                <button class="close-modal" id="closeCreate">&times;</button>
                <h4>Nueva Convocatoria</h4>
                <form id="createForm" enctype="multipart/form-data">
                    <div class="form-group"><label>Título</label><input type="text" name="titulo" required></div>
                    <div class="form-group"><label>Descripción</label><textarea name="descripcion" rows="3"></textarea>
                    </div>
                    <div class="form-group"><label>Requisitos (líneas)</label><textarea name="requisitos"
                            rows="3"></textarea></div>
                    <div class="form-group"><label>Fecha Inicio</label><input type="date" name="fechaInicio" required>
                    </div>
                    <div class="form-group"><label>Fecha Final</label><input type="date" name="fechaFinal" required>
                    </div>
                    <div class="form-group"><label>Área</label><select name="area" required>
                            <option value="">--</option>
                            <?php foreach ($areasList as $ar): ?>
                            <option value="<?= $ar['idArea'] ?>"><?= htmlspecialchars($ar['nombre']) ?></option>
                            <?php endforeach; ?>
                        </select>
                    </div>
                    <div class="form-group"><label>Sector</label><select name="sector" required>
                            <option value="">--</option>
                            <?php foreach ($sectoresList as $sector): ?>
                            <option value="<?= $sector['idSector'] ?>"><?= htmlspecialchars($sector['nombre']) ?>
                            </option>
                            <?php endforeach; ?>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>URL formulario externo (opcional)</label>
                        <input type="url" name="urlFormulario" placeholder="https://">
                    </div>
                    <div class="form-group"><label>Portada</label><input type="file" name="imagenPortada"
                            accept="image/*"></div>
                    <div style="text-align:right; margin-top:1rem;">
                        <button type="button" class="btn" id="cancelCreate">Cancelar</button>
                        <button type="submit" class="btn btn-primary">Guardar</button>
                    </div>
                </form>
            </div>
        </div>
    </main>

    <script>
    const createBtn = document.getElementById('createBtn');
    const createModal = document.getElementById('createModal');
    const closeCreate = document.getElementById('closeCreate');
    const cancelCreate = document.getElementById('cancelCreate');
    const createForm = document.getElementById('createForm');

    createBtn.addEventListener('click', () => createModal.style.display = 'flex');
    closeCreate.addEventListener('click', () => createModal.style.display = 'none');
    cancelCreate.addEventListener('click', () => createModal.style.display = 'none');
    createModal.addEventListener('click', e => {
        if (e.target === createModal) createModal.style.display = 'none';
    });

    createForm.addEventListener('submit', e => {
        e.preventDefault();
        const data = new FormData(createForm);
        fetch('create.php', {
                method: 'POST',
                body: data
            })
            .then(res => res.json())
            .then(json => {
                if (json.success) location.reload();
                else alert(json.message || 'Error al crear convocatoria');
            })
            .catch(err => console.error(err));
    });
    </script>
</body>

</html>