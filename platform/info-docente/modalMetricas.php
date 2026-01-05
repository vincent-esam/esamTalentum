<?php
$metStmt = $pdo->prepare(
    "SELECT idMetricas, observaciones, recomendaciones
     FROM metricas
     WHERE idDocente = :id
     ORDER BY fecha DESC
     LIMIT 1"
);
$metStmt->execute(['id' => $idDocente]);
$existingMetrica = $metStmt->fetch(PDO::FETCH_ASSOC);

$savedCotejos = [];
if ($existingMetrica) {
    $critStmt = $pdo->prepare(
        "SELECT idCriterio, cotejo
         FROM metricas_criteriosevaluacion
         WHERE idMetrica = :idm"
    );
    $critStmt->execute(['idm' => $existingMetrica['idMetricas']]);
    foreach ($critStmt->fetchAll(PDO::FETCH_ASSOC) as $row) {
        $savedCotejos[$row['idCriterio']] = $row['cotejo'];
    }
}

$stmt = $pdo->query("
SELECT id_Criterio, criterio, 
       CASE 
         WHEN criterio IN ('Disposicion de tiempo','Manejo de plataforma Moodle','Conformidad del servicio de honorarios')
           THEN 'binary' 
         ELSE 'scale' 
       END AS tipoCotejo
FROM criterios_evaluacion
ORDER BY id_Criterio
");
$criterios = $stmt->fetchAll(PDO::FETCH_ASSOC);
?>

<div class="modal-overlay" id="metricsModal" style="display:none;">
    <div class="modal modal-large">
        <h4>Métricas de Evaluación</h4>
        <form id="metricsForm" action="/admin/saveMetricas.php" method="POST">
            <input type="hidden" name="idDocente" value="<?= htmlspecialchars($idDocente) ?>">

            <?php foreach ($criterios as $c): ?>
                <fieldset>
                    <legend><?= htmlspecialchars($c['criterio']) ?></legend>

                    <?php if ($c['tipoCotejo'] === 'binary'): ?>
                        <label>
                            <input type="radio" name="cotejo[<?= $c['id_Criterio'] ?>]" value="Cumple" required
                                <?= (isset($savedCotejos[$c['id_Criterio']]) && $savedCotejos[$c['id_Criterio']] === 'Cumple') ? 'checked' : '' ?>>
                            Cumple
                        </label>
                        <label>
                            <input type="radio" name="cotejo[<?= $c['id_Criterio'] ?>]" value="No Cumple"
                                <?= (isset($savedCotejos[$c['id_Criterio']]) && $savedCotejos[$c['id_Criterio']] === 'No Cumple') ? 'checked' : '' ?>>
                            No Cumple
                        </label>

                    <?php else: ?>
                        <?php foreach (['Excelente', 'Bueno', 'Regular', 'Deficiente'] as $opt): ?>
                            <label>
                                <input type="radio" name="cotejo[<?= $c['id_Criterio'] ?>]" value="<?= $opt ?>" required
                                    <?= (isset($savedCotejos[$c['id_Criterio']]) && $savedCotejos[$c['id_Criterio']] === $opt) ? 'checked' : '' ?>>
                                <?= $opt ?>
                            </label>
                        <?php endforeach; ?>
                    <?php endif; ?>

                </fieldset>
            <?php endforeach; ?>

            <div class="form-group">
                <label for="observaciones">Observaciones</label>
                <textarea id="observaciones" name="observaciones"
                    rows="3"><?= htmlspecialchars($existingMetrica['observaciones'] ?? '') ?></textarea>
            </div>
            <div class="form-group">
                <label for="recomendaciones">Recomendaciones</label>
                <textarea id="recomendaciones" name="recomendaciones"
                    rows="3"><?= htmlspecialchars($existingMetrica['recomendaciones'] ?? '') ?></textarea>
            </div>

            <div class="modal-actions">
                <button type="button" class="close-btn" id="metricsCancel">Cancelar</button>
                <button type="submit" class="btn">Guardar</button>
            </div>
        </form>
    </div>
</div>

<script>
    function makeAutoResize(id) {
        const ta = document.getElementById(id);
        if (!ta) return;
        const resize = () => {
            ta.style.height = 'auto';
            ta.style.height = ta.scrollHeight + 'px';
        };
        ta.addEventListener('input', resize);
        resize();
    }

    const btnMetrics = document.getElementById('btnMetrics');
    const metricsModal = document.getElementById('metricsModal');
    const metricsCancel = document.getElementById('metricsCancel');
    const metricsForm = document.getElementById('metricsForm');

    btnMetrics.addEventListener('click', () => {
        metricsModal.style.display = 'flex';
        makeAutoResize('observaciones');
        makeAutoResize('recomendaciones');
    });

    metricsCancel.addEventListener('click', () => {
        metricsModal.style.display = 'none';
    });
    metricsModal.addEventListener('click', e => {
        if (e.target === metricsModal) metricsModal.style.display = 'none';
    });
</script>