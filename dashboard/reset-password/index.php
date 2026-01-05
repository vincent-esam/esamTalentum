<?php
session_start();

if (!isset($_SESSION['user_id'])) {
    header('Location: ../../login/');
    exit;
}

require '../../config/database.php';

$query = "SELECT idDocente, reset FROM docentes WHERE idDocente = :user_id";
$stmt = $pdo->prepare($query);
$stmt->execute(['user_id' => $_SESSION['user_id']]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$user) {
    header('Location: ../../login/');
    exit;
}

if ($user['reset'] === 0) {
    header('Location: ../../dashboard/inicio/');
    exit;
}
?>
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Reiniciar contraseña | Sistema Académico - Docentes ESAM</title>
    <link rel="stylesheet" href="../../styles/dashboard.css">
    <link rel="stylesheet" href="../../styles/card.css">
    <style>
        body {
            margin: 0;
            padding: 2rem;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
        }

        .reset-card {
            max-width: 400px;
            width: 100%;
        }

        .reset-card:hover {
            transform: none;
        }

        .reset-card .conv-card-content {
            padding: 2rem;
        }

        .form-group {
            position: relative;
            margin-bottom: 1rem;
        }

        .form-group .toggle-visibility {
            position: absolute;
            top: 50%;
            right: 0.75rem;
            transform: translateY(-50%);
            background: none;
            border: none;
            padding: 0;
            cursor: pointer;
        }

        .form-group .toggle-visibility svg {
            width: 1.25rem;
            height: 1.25rem;
        }

        .form-group label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: bold;
        }

        .form-group input {
            width: 100%;
            padding: 0.75rem 2.5rem 0.75rem 0.75rem;
            border: 1px solid var(--glass-border);
            border-radius: 4px;
            background: var(--input-bg);
            font-size: 1rem;
            color: var(--text-main);
            box-sizing: border-box;
        }

        .form-group .toggle-visibility {
            position: absolute;
            top: 50%;
            right: 0.75rem;
            transform: translateY(-50%);
            background: none;
            border: none;
            cursor: pointer;
            font-size: 1.2rem;
            color: var(--text-muted);
        }

        .btn-submit {
            width: 100%;
            padding: 0.75rem;
            border: none;
            background: #007bff;
            color: var(--text-white);
            border-radius: 4px;
            font-size: 1rem;
            cursor: pointer;
            transition: background-color 0.2s;
        }

        .btn-submit:hover {
            background: #0056b3;
        }

        .error {
            color: #e74c3c;
            font-size: 0.875rem;
            margin-top: -1rem;
            margin-bottom: 1rem;
        }
    </style>
</head>

<body>

    <div class="conv-card reset-card">
        <div class="conv-card-content">
            <h2 style="text-align:center;margin-top:0;margin-bottom:1.5rem;">Reiniciar contraseña</h2>
            <form id="resetForm">
                <div class="form-group">
                    <label for="newPassword">Nueva contraseña</label>
                    <input type="password" id="newPassword" name="newPassword" required minlength="8"
                        placeholder="Al menos 8 caracteres">
                    <button type="button" class="toggle-visibility" data-target="newPassword"
                        aria-label="Mostrar contraseña">
                        <svg class="eye-closed" viewBox="0 0 18.83105 12.87469" width="20" height="20" id="eyeClosed">
                            <path
                                d="M18.55371,5.77533C17.5166,4.561,13.791.6,9.415.6A8.26832,8.26832,0,0,0,6.6322,1.116l.78461.78454A7.08766,7.08766,0,0,1,9.415,1.6c3.627,0,6.84277,3.11474,8.09277,4.5A17.8194,17.8194,0,0,1,14.372,8.85577l.71374.71369a19.0434,19.0434,0,0,0,3.468-3.14423L18.83105,6.1Z">
                            </path>
                            <path
                                d="M13.26428,9.52747,11.33307,7.55786,7.97455,4.13263,6.22418,2.34747l-.73651-.7511L3.92242,0l-.714.70007L4.577,2.09583A18.45961,18.45961,0,0,0,.27734,5.77533L0,6.1l.27734.32519C1.31445,7.6391,5.03809,11.6,9.415,11.6a8.74763,8.74763,0,0,0,3.63623-.86164l2.09467,2.13629.714-.70007-1.873-1.91028ZM1.32324,6.1a17.94969,17.94969,0,0,1,3.971-3.27271L7.34,4.91376A2.46694,2.46694,0,0,0,7.6424,7.75452a2.2748,2.2748,0,0,0,2.96307.4895l1.70026,1.734C6.54523,12.57184,1.32324,6.1,1.32324,6.1Z">
                            </path>
                        </svg>
                        <svg class="eye-open" viewBox="0 0 18.83105 11" width="20" height="20" id="eyeOpen"
                            style="display:none;">
                            <ellipse cx="9.41549" cy="5.5" rx="2.37411" ry="2.49117"></ellipse>
                            <path
                                d="M9.41553,11C5.03809,11,1.31445,7.03906.27734,5.82471L0,5.5l.27734-.32471C1.31445,3.96143,5.03809,0,9.41553,0,13.791,0,17.5166,3.96094,18.55371,5.17529L18.83105,5.5l-.27734.32471C17.5166,7.03906,13.791,11,9.41553,11ZM1.32324,5.5C2.57275,6.88477,5.78857,10,9.41553,10c3.62646,0,6.84228-3.11523,8.09228-4.5C16.25781,4.11475,13.042,1,9.41553,1,5.78857,1,2.57275,4.11475,1.32324,5.5Z">
                            </path>
                        </svg>
                    </button>
                </div>
                <div class="form-group">
                    <label for="confirmPassword">Repetir contraseña</label>
                    <input type="password" id="confirmPassword" name="confirmPassword" required
                        placeholder="Vuelve a escribir la contraseña">
                    <button type="button" class="toggle-visibility" data-target="confirmPassword"
                        aria-label="Mostrar contraseña">
                        <svg class="eye-closed" viewBox="0 0 18.83105 12.87469" width="20" height="20" id="eyeClosed">
                            <path
                                d="M18.55371,5.77533C17.5166,4.561,13.791.6,9.415.6A8.26832,8.26832,0,0,0,6.6322,1.116l.78461.78454A7.08766,7.08766,0,0,1,9.415,1.6c3.627,0,6.84277,3.11474,8.09277,4.5A17.8194,17.8194,0,0,1,14.372,8.85577l.71374.71369a19.0434,19.0434,0,0,0,3.468-3.14423L18.83105,6.1Z">
                            </path>
                            <path
                                d="M13.26428,9.52747,11.33307,7.55786,7.97455,4.13263,6.22418,2.34747l-.73651-.7511L3.92242,0l-.714.70007L4.577,2.09583A18.45961,18.45961,0,0,0,.27734,5.77533L0,6.1l.27734.32519C1.31445,7.6391,5.03809,11.6,9.415,11.6a8.74763,8.74763,0,0,0,3.63623-.86164l2.09467,2.13629.714-.70007-1.873-1.91028ZM1.32324,6.1a17.94969,17.94969,0,0,1,3.971-3.27271L7.34,4.91376A2.46694,2.46694,0,0,0,7.6424,7.75452a2.2748,2.2748,0,0,0,2.96307.4895l1.70026,1.734C6.54523,12.57184,1.32324,6.1,1.32324,6.1Z">
                            </path>
                        </svg>
                        <svg class="eye-open" viewBox="0 0 18.83105 11" width="20" height="20" id="eyeOpen"
                            style="display:none;">
                            <ellipse cx="9.41549" cy="5.5" rx="2.37411" ry="2.49117"></ellipse>
                            <path
                                d="M9.41553,11C5.03809,11,1.31445,7.03906.27734,5.82471L0,5.5l.27734-.32471C1.31445,3.96143,5.03809,0,9.41553,0,13.791,0,17.5166,3.96094,18.55371,5.17529L18.83105,5.5l-.27734.32471C17.5166,7.03906,13.791,11,9.41553,11ZM1.32324,5.5C2.57275,6.88477,5.78857,10,9.41553,10c3.62646,0,6.84228-3.11523,8.09228-4.5C16.25781,4.11475,13.042,1,9.41553,1,5.78857,1,2.57275,4.11475,1.32324,5.5Z">
                            </path>
                        </svg>
                    </button>
                    <div id="matchError" class="error" style="display:none;">Las contraseñas no coinciden.</div>
                </div>
                <button type="submit" class="btn-submit">Actualizar contraseña</button>
            </form>
        </div>
    </div>

    <script>
        document.querySelectorAll('.toggle-visibility').forEach(btn => {
            btn.addEventListener('click', () => {
                const input = document.getElementById(btn.dataset.target);
                const eyeOpen = btn.querySelector('.eye-open');
                const eyeClosed = btn.querySelector('.eye-closed');
                const isHidden = input.type === 'password';

                input.type = isHidden ? 'text' : 'password';
                eyeOpen.style.display = isHidden ? 'inline' : 'none';
                eyeClosed.style.display = isHidden ? 'none' : 'inline';
                btn.setAttribute('aria-label', isHidden ? 'Ocultar contraseña' : 'Mostrar contraseña');
            });
        });

        document.getElementById('resetForm').addEventListener('submit', e => {
            const pw = document.getElementById('newPassword').value;
            const cpw = document.getElementById('confirmPassword').value;
            const err = document.getElementById('matchError');
            if (pw !== cpw) {
                e.preventDefault();
                err.style.display = 'block';
            } else {
                err.style.display = 'none';
                fetch('changePassword.php', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: new URLSearchParams({
                        'newPassword': pw,
                        'confirmPassword': cpw,
                    }),
                })
                    .then(response => response.json())
                    .then(data => {
                        if (data.success) {
                            alert(data.message);
                            window.location.href = '../../dashboard/inicio/';
                        } else {
                            alert(data.message);
                        }
                    })
                    .catch(error => {
                        console.error('Error:', error);
                        alert('Ocurrió un error al actualizar la contraseña.');
                    });
            }
        });
    </script>
</body>

</html>