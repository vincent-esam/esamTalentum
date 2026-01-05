<div class="conv-card">
    <a href="../info-notice/?id=<?= intval($c['idConvocatoria']) ?>">
        <img src="<?= htmlspecialchars('../../' . $c['imagenPortada']) ?>"
            alt="Portada <?= htmlspecialchars($c['titulo']) ?>">
        <div class="conv-card-content">
            <h3><?= strtoupper(htmlspecialchars($c['titulo'])) ?></h3>
            <div class="conv-dates">
                Desde: <?= date('d/m/Y', strtotime($c['fechaInicio'])) ?><br>
                Hasta: <?= date('d/m/Y', strtotime($c['fechaFinal'])) ?>
            </div>
        </div>
    </a>
</div>