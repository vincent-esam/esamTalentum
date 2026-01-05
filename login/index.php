<?php
// login.php
// Sistema de inicio de sesión para Escuela de Negocios ESAM

session_start();

// Si el usuario ya está logueado, redirigir según su rol
if (!empty($_SESSION['logged_in'])) {
    if ($_SESSION['role'] === 2) {
        header('Location: ../platform/inicio/');
    } else {
        header('Location: ../dashboard/inicio/');
    }
    exit;
}

// Incluir conexión a base de datos
require '../config/database.php';

// Obtener mensaje de error si existe
$err = $_SESSION['login_error'] ?? '';
unset($_SESSION['login_error']);

// Variables para la página
$pageTitle = "Iniciar sesión | Escuela de Negocios ESAM";
$siteName = "esam.edu.bo";
$description = "Únete a nuestra comunidad estudiantil desde cualquier parte del mundo.";
$currentYear = date('Y');

// Procesar formulario cuando se envía
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $usuario = trim($_POST['usuario']);
    $password = $_POST['password'];

    // Buscar usuario por nombre de usuario o correo
    $sql = "SELECT id, password, idRol, reset, correo
            FROM usuarios
            WHERE usuario = :usuario OR correo = :usuario
            LIMIT 1";
    $stmt = $pdo->prepare($sql);
    $stmt->execute(['usuario' => $usuario]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$user) {
        $_SESSION['login_error'] = "El usuario o correo «{$usuario}» no existe. Prueba con tu correo electrónico.";
        header('Location: index.php');
        exit;
    }

    if (!password_verify($password, $user['password'])) {
        $_SESSION['login_error'] = "Contraseña incorrecta, inténtalo de nuevo.";
        header('Location: index.php');
        exit;
    }

    // Establecer variables de sesión
$_SESSION['user_id'] = $user['id'];
    $_SESSION['role'] = $user['idRol'];
    $_SESSION['logged_in'] = true;
    $_SESSION['user_email'] = $user['correo'];

    // Redirigir según rol/reset
    if ($user['idRol'] === 4 && $user['reset'] == 1) {
        header('Location: ../dashboard/reset-password/');
    } elseif ($user['idRol'] === 4) {
        header('Location: ../dashboard/inicio/');
    } else {
        header('Location: ../platform/inicio/');
    }
    exit;
}
?>
<!DOCTYPE html>
<html lang="es">

    <head>
        <meta charset="utf-8" />
        <meta http-equiv="X-UA-Compatible" content="IE=edge, chrome=1" />
        <link rel="icon" type="image/png" href="../images/logo_esam.webp" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, viewport-fit=cover, user-scalable=no" />
        <meta name="title" content="<?php echo htmlspecialchars($siteName); ?>" />
        <meta name="description" content="<?php echo htmlspecialchars($description); ?>" />
        <title><?php echo htmlspecialchars($pageTitle); ?></title>
        <link rel="stylesheet" href="../css/primary-login.css">
    </head>

    <body>
        <aside id="mobile-height-control-element"></aside>
        <div>
            <div dir="ltr" class="Main_site-wrapper">
                <svg height="0" width="0" class="u-visually-hidden">
                    <defs>
                        <clippath id="panoramicButtonMask" clipPathUnits="objectBoundingBox">
                            <path d="M.39482.02114a.272.272,0,0,1,.21037,0h0L.66164.0448A.99919.99919,0,0,1,.75989.09245h0L.81346.12214A.27533.27533,0,0,1,.94462.28776h0L.96145.347A1.01533,1.01533,0,0,1,.98571.454h0L.99606.51471A.27716.27716,0,0,1,.94925.72123h0L.91378.77139a1.00987,1.00987,0,0,1-.068.08586h0l-.04067.046A.273.273,0,0,1,.61559.99514h0L.55453.99849a.99672.99672,0,0,1-.109,0h0L.38442.99514A.273.273,0,0,1,.19489.90323h0L.15422.85725a1.00987,1.00987,0,0,1-.068-.08586h0L.05076.72123A.27721.27721,0,0,1,.004.51471h0L.0143.454A1.01533,1.01533,0,0,1,.03856.347h0L.05539.28776A.27533.27533,0,0,1,.18655.12214h0L.24012.09245A1.00029,1.00029,0,0,1,.33837.0448h0Z"></path>
                        </clippath>
                    </defs>
                </svg>
                <div class="modal"></div>
                <div class="cookie"></div>
                <div class="ui">
                    <div class="fresnel-container fresnel-greaterThanOrEqual-MENU ">
                        <header class="site-header Header_site-header Header_site-header--visible Header_site-header--day undefined header-enter-done">
                            <div>
                                <ul class="Header_site-header__left">
                                    <li class="Header_site-header__left-logo">
                                        <a aria-current="false" href="/"><img alt="Logo de ESAM" src="../images/logo_esam_principal-alt.avif"></a>
                                    </li>
                                </ul>
                            </div>
                        </header>
                    </div>
                    <div class="fresnel-container fresnel-lessThan-MENU ">
                        <header class="site-header HeaderMobile_site-header HeaderMobile_site-header--visible HeaderMobile_site-header--day undefined">
                            <div class="HeaderMobile_site-header__mobile-container">
                                <ul class="HeaderMobile_site-header__left">
                                    <li class="HeaderMobile_site-header__left-logo"><a aria-current="false" href="../"><img alt="Logo ESAM" src="../images/logo_esam_principal-alt.avif"></a></li>
                                </ul>
                            </div>
                        </header>
                    </div>
                </div>
                <main id="main-content" class="page">
                    <div class="signin_page-sign-in page Page_page">
                        <div class="page-view">
                            <div class="page-container">
                                <div class="layout-with-aside LayoutWithAside_layout-with-aside">
                                    <aside class="user-auth-aside UserAuthAside_user-auth-aside">
                                        <h2 class="heading Heading_heading Heading_heading--h3 Heading_heading--day Heading_heading--thin">
                                            <b>Inicia sesión</b> <br /> con tu cuenta
                                        </h2>
                                        <div class="fresnel-container fresnel-lessThan-L ">
                                            <div class="signin_page-sign-in__benefits">
                                                <p class="signin_page-sign-in__benefits-text text Text_text Text_text--subtitle Text_text--day Text_text--s Text_text--book">
                                                    Crea una cuenta y disfruta de los beneficios <button type="button" id="show-benefits-btn">Ver beneficios</button>
                                                </p>
                                            </div>
                                        </div>
                                        <div class="fresnel-container fresnel-greaterThanOrEqual-L ">
                                            <div class="user-auth-list UserAuthList_user-auth-list">
                                                <div class="UserAuthList_user-auth-list__row">
                                                    <div class="fresnel-container fresnel-greaterThanOrEqual-L UserAuthList_user-auth-list__row--media ">
                                                        <div class="UserAuthList_user-auth-list__icon">
                                                            <span class="svg svg--profile-bold" aria-hidden="true" style="width: 14px; height: 16px;">
                                                                <svg viewBox="0 0 13.92 16" width="14" height="16">
                                                                    <path d="M7,8a4,4,0,1,1,4-4A4,4,0,0,1,7,8ZM7,1.4A2.6,2.6,0,1,0,9.6,4,2.61,2.61,0,0,0,7,1.4Z"></path>
                                                                    <path d="M7,16a20.22,20.22,0,0,1-4-.39L.68,15.14l-.16-.27c-.41-.67-.6-1.2-.28-1.72a1.63,1.63,0,0,1,.65-.6l4-2a4.7,4.7,0,0,1,4.2,0l4,2a1.56,1.56,0,0,1,.65.6A1.58,1.58,0,0,1,14,14v.49l-3,1.12A20.22,20.22,0,0,1,7,16ZM1.57,13.89l1.74.34a18.79,18.79,0,0,0,7.32,0l1.58-.59L8.47,11.75a3.3,3.3,0,0,0-2.94,0l-4,2h0Z"></path>
                                                                </svg>
                                                            </span>
                                                        </div>
                                                        <div class="UserAuthList_user-auth-list__content">
                                                            <div class="accordion Accordion_accordion Accordion_accordion--light">
                                                                <button type="button" class="accordion__button Accordion_accordion__button" aria-expanded="false">
                                                                    <p class="text Text_text Text_text--paragraph Text_text--day Text_text--s Text_text--book">
                                                                        Utiliza un perfil para todas las plataformas de la Escuela de Negocios ESAM</p>
                                                                    <span class="svg svg--chevron-down" aria-hidden="true" style="width: 10px; height: 6px;">
                                                                        <svg viewBox="0 0 6.44945 3.97447" width="10" height="6">
                                                                            <path d="M3.18211,3.97447H3.17479a.49727.49727,0,0,1-.36377-.165L.12889.83531A.49991.49991,0,1,1,.87108.16539l2.32178,2.5747,2.3955-2.5A.50007.50007,0,0,1,6.311.9315L3.54344,3.82017A.50171.50171,0,0,1,3.18211,3.97447Z"></path>
                                                                        </svg>
                                                                    </span>
                                                                </button>
                                                                <div class="Accordion_accordion__dropdown-wrapper" style="max-height: 0px;">
                                                                    <div class="accordion__dropdown Accordion_accordion__dropdown">
                                                                        <ul class="platform-list undefined">
                                                                            <li class="PlatformList_platform-list__item">
                                                                                <figure class="PlatformList_platform-list__img" aria-hidden="true">
                                                                                    <img alt="Plataforma moodle" src="../images/moodle.webp" srcSet="../images/moodle.webp 2x" />
                                                                                </figure>
                                                                                <p class="text Text_text Text_text--paragraph Text_text--day Text_text--s Text_text--medium">Plataforma Moodle</p>
                                                                                <span class="u-visually-hidden">.</span>
                                                                            </li>
                                                                            <li class="PlatformList_platform-list__item">
                                                                                <figure class="PlatformList_platform-list__img" aria-hidden="true">
                                                                                    <img alt="Scientific Universe" src="../images/cc-isotipo_2.svg" srcSet="../images/cc-isotipo_2.svg 2x" />
                                                                                </figure>
                                                                                <p class="text Text_text Text_text--paragraph Text_text--day Text_text--s Text_text--medium">Scientific Universe</p>
                                                                                <span class="u-visually-hidden">.</span>
                                                                            </li>
                                                                            <li class="PlatformList_platform-list__item">
                                                                                <figure class="PlatformList_platform-list__img" aria-hidden="true">
                                                                                    <img alt="Tesis.com" src="../images/tc-isotipo.svg" srcSet="../images/tc-isotipo.svg 2x" />
                                                                                </figure>
                                                                                <p class="text Text_text Text_text--paragraph Text_text--day Text_text--s Text_text--medium">Tesis.com</p>
                                                                                <span class="u-visually-hidden">.</span>
                                                                            </li>
                                                                        </ul>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div class="fresnel-container fresnel-lessThan-L "></div>
                                                </div>
                                                <div class="UserAuthList_user-auth-list__row">
                                                    <div class="fresnel-container fresnel-greaterThanOrEqual-L UserAuthList_user-auth-list__row--media ">
                                                        <div class="UserAuthList_user-auth-list__icon">
                                                            <span class="svg svg--following" aria-hidden="true" style="width: 18px; height: 18px;">
                                                                <svg viewBox="0 0 17.40039 19.60889" width="18" height="18">
                                                                    <path d="M14.78027,19.60889H2.62012A2.62329,2.62329,0,0,1,0,16.98877V8.16162A2.623,2.623,0,0,1,2.62012,5.5415H14.78027a2.62329,2.62329,0,0,1,2.62012,2.62012v8.82715A2.6236,2.6236,0,0,1,14.78027,19.60889ZM2.62012,6.94189A1.22074,1.22074,0,0,0,1.40039,8.16162v8.82715A1.22074,1.22074,0,0,0,2.62012,18.2085H14.78027A1.22074,1.22074,0,0,0,16,16.98877V8.16162a1.22074,1.22074,0,0,0-1.21973-1.21973Z"></path>
                                                                    <path d="M15.10059,4.0918H2.30029a.7002.7002,0,0,1,0-1.40039h12.8003a.7002.7002,0,0,1,0,1.40039Z"></path>
                                                                    <path d="M13.5,1.40039H3.90039A.7002.7002,0,0,1,3.90039,0H13.5a.7002.7002,0,1,1,0,1.40039Z"></path>
                                                                    <path d="M7.8623,15.04932H7.855a.70138.70138,0,0,1-.5-.21778L5.64111,13.02979a.70008.70008,0,0,1,1.01465-.96485l1.21729,1.28027,2.959-2.98046a.7002.7002,0,0,1,.99414.98632L8.35889,14.84229A.69787.69787,0,0,1,7.8623,15.04932Z"></path>
                                                                </svg>
                                                            </span>
                                                        </div>
                                                        <div class="UserAuthList_user-auth-list__content">
                                                            <p class="UserAuthList_user-auth-list__text text Text_text Text_text--paragraph Text_text--day Text_text--s Text_text--book">
                                                                Guarda el contenido que te interesa para verlo más tarde en cualquiera de tus dispositivos
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div class="fresnel-container fresnel-lessThan-L "></div>
                                                </div>
                                                <div class="UserAuthList_user-auth-list__row">
                                                    <div class="fresnel-container fresnel-greaterThanOrEqual-L UserAuthList_user-auth-list__row--media ">
                                                        <div class="UserAuthList_user-auth-list__icon">
                                                            <span class="svg svg--bookmark" aria-hidden="true" style="width: 16px; height: 16px;">
                                                                <svg viewBox="0 0 9 11.15723" width="16" height="16">
                                                                    <path d="M7.7998,11.15723a1.20234,1.20234,0,0,1-.78906-.2959L4.5,8.66406,1.99023,10.86035A1.20021,1.20021,0,0,1,0,9.957V2.1001A2.10221,2.10221,0,0,1,2.1001,0H6.90039A2.1018,2.1018,0,0,1,9,2.1001V9.957A1.20115,1.20115,0,0,1,7.7998,11.15723ZM4.5,7.33594,7.668,10.1084A.20887.20887,0,0,0,8,9.957V2.1001A1.10112,1.10112,0,0,0,6.90039,1H2.1001A1.10154,1.10154,0,0,0,1,2.1001V9.957a.19873.19873,0,0,0,.04834.13086.20214.20214,0,0,0,.28418.01953Z"></path>
                                                                </svg>
                                                            </span>
                                                        </div>
                                                        <div class="UserAuthList_user-auth-list__content">
                                                            <p class="UserAuthList_user-auth-list__text text Text_text Text_text--paragraph Text_text--day Text_text--s Text_text--book">
                                                                Usa el botón de Seguir para encontrar contenido sugerido que te pueda interesar
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div class="fresnel-container fresnel-lessThan-L "></div>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="user-auth-footer UserAuthFooter_user-auth-footer">
                                            <div class="UserAuthFooter_user-auth-footer__container">
                                                <p class="text Text_text Text_text--paragraph Text_text--day Text_text--s Text_text--book">
                                                    ¿No tienes una cuenta?<a class="UserAuthFooter_user-auth-footer__link" aria-current="false" href="register.php">Registrarse</a>
                                                </p>
                                            </div>
                                        </div>
                                    </aside>
                                    <section class="page-content PageContent_page-content">
                                        <div class="page-content__container PageContent_page-content__container">
                                            <h1 class="u-visually-hidden">Iniciar sesión</h1>
                                            <div class="signin_page-sign-in__content">
                                                <form method="POST" action="<?php echo htmlspecialchars($_SERVER['PHP_SELF']); ?>" class="SignInForm_sign-in-form">
                                                    <div aria-live="polite">
                                                        <div>
                                                            <?php if ($err): ?>
                                                            <div class="form-error FormGlobalError_form-error">
                                                                <p class="FormGlobalError_form-error__text text Text_text Text_text--paragraph Text_text--day Text_text--s Text_text--medium">
                                                                    <?php echo htmlspecialchars($err); ?>
                                                                </p>
                                                                <div class="FormGlobalError_form-error__icon">
                                                                    <span class="svg svg--warning" aria-hidden="true" style="width: 20px; height: 20px;">
                                                                        <svg viewBox="0 0 19 17" width="20" height="20">
                                                                            <path d="M18,17H1a.93.93,0,0,1-.83-.49,1,1,0,0,1,0-1L8.73.49A1,1,0,0,1,9.57,0h0a.94.94,0,0,1,.83.5l8.47,15a1,1,0,0,1,0,1A1,1,0,0,1,18,17ZM9.57,1.05,1,16H18Z"></path>
                                                                            <circle cx="9.5" cy="13" r="0.5"></circle>
                                                                            <path d="M9.5,6.5h0A.5.5,0,0,1,10,7v4a.5.5,0,0,1-.5.5h0A.5.5,0,0,1,9,11V7A.5.5,0,0,1,9.5,6.5Z"></path>
                                                                        </svg>
                                                                    </span>
                                                                </div>
                                                            </div>
                                                            <?php endif; ?>
                                                        </div>
                                                    </div>
                                                    <div class="form-row FormRow_form-row FormRow_form-row--columns">
                                                        <div class="form-field FormField_form-field">
                                                            <label class="form-field-label FormFieldLabel_form-field-label" for="usuario">
                                                                <p class="text Text_text Text_text--eyebrow Text_text--day Text_text--m Text_text--semi-bold">Usuario o Correo</p>
                                                            </label>
                                                            <div class="input-email undefined input Input_input">
                                                                <input type="text" id="usuario" name="usuario" value="<?php echo isset($_POST['usuario']) ? htmlspecialchars($_POST['usuario']) : ''; ?>" required />
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div class="form-row FormRow_form-row FormRow_form-row--columns">
                                                        <div class="form-field FormField_form-field">
                                                            <label class="form-field-label FormFieldLabel_form-field-label" for="password">
                                                                <p class="text Text_text Text_text--eyebrow Text_text--day Text_text--m Text_text--semi-bold">Contraseña</p>
                                                            </label>
                                                            <div class="input-password Password_input-password">
                                                                <input type="password" name="password" id="password" required />
                                                                <button type="button" class="Password_input-password__button">
                                                                    <span style="width:20px;height:20px" class="svg svg--eye-hidden" aria-hidden="true">
                                                                        <svg viewBox="0 0 18.83105 12.87469" width="20" height="20">
                                                                            <path d="M18.55371,5.77533C17.5166,4.561,13.791.6,9.415.6A8.26832,8.26832,0,0,0,6.6322,1.116l.78461.78454A7.08766,7.08766,0,0,1,9.415,1.6c3.627,0,6.84277,3.11474,8.09277,4.5A17.8194,17.8194,0,0,1,14.372,8.85577l.71374.71369a19.0434,19.0434,0,0,0,3.468-3.14423L18.83105,6.1Z"></path>
                                                                            <path d="M13.26428,9.52747,11.33307,7.55786,7.97455,4.13263,6.22418,2.34747l-.73651-.7511L3.92242,0l-.714.70007L4.577,2.09583A18.45961,18.45961,0,0,0,.27734,5.77533L0,6.1l.27734.32519C1.31445,7.6391,5.03809,11.6,9.415,11.6a8.74763,8.74763,0,0,0,3.63623-.86164l2.09467,2.13629.714-.70007-1.873-1.91028ZM1.32324,6.1a17.94969,17.94969,0,0,1,3.971-3.27271L7.34,4.91376A2.46694,2.46694,0,0,0,7.6424,7.75452a2.2748,2.2748,0,0,0,2.96307.4895l1.70026,1.734C6.54523,12.57184,1.32324,6.1,1.32324,6.1Z"></path>
                                                                        </svg>
                                                                    </span>
                                                                </button>
                                                            </div>
                                                            <p class="form-field-link FormFieldLink_form-field-link">
                                                                <button type="button" id="forgot-password-btn">¿Olvidaste tu contraseña?</button>
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <button id="submitBtn" type="submit" class="button-pill-primary ButtonPill_button-pill-primary ButtonPill_button-pill-primary--m">
                                                        <div class="ButtonPill_button-pill-primary__background-wrapper">
                                                            <span class="button-pill-primary__background ButtonPill_button-pill-primary__background"></span>
                                                        </div>
                                                        <span class="button-pill-content Content_button-pill-content Content_button-pill-content--icon-left">
                                                            <div class="Content_button-pill-content__mask">
                                                                <span class="Content_button-pill-content__label button-pill-content__label">Iniciar sesión</span>
                                                                <span aria-hidden="true" class="Content_button-pill-content__label button-pill-content__label">Iniciar sesión</span>
                                                            </div>
                                                        </span>
                                                    </button>
                                                </form>
                                                <div id="modals-container"></div>
                                            </div>
                                        </div>
                                    </section>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
                <!-- Footer opcional -->
                <footer style="text-align: center; padding: 20px; color: #666;">
                    <p>&copy; <?php echo $currentYear; ?> Escuela de Negocios ESAM. Todos los derechos reservados.</p>
                </footer>
            </div>
        </div>

        <script>
        document.addEventListener("DOMContentLoaded", function () {
            const accordion = document.querySelector(".Accordion_accordion");
            const button = accordion.querySelector("button");
            const dropdownWrapper = accordion.querySelector(".Accordion_accordion__dropdown-wrapper");

            button.addEventListener("click", () => {
                const isExpanded = button.getAttribute("aria-expanded") === "true";
                button.setAttribute("aria-expanded", String(!isExpanded));
                accordion.classList.toggle("Accordion_accordion--expanded", !isExpanded);

                if (!isExpanded) {
                    dropdownWrapper.style.maxHeight = dropdownWrapper.scrollHeight + "px";
                } else {
                    dropdownWrapper.style.maxHeight = "0px";
                }

                const textElement = dropdownWrapper.querySelector("p");
                if (textElement) {
                    textElement.textContent = !isExpanded ? "Plataforma Moodle" : "Plataforma Moodle";
                }
            });
        });

        // Validación en tiempo real y mostrar/ocultar contraseña
        const usuarioInput = document.getElementById("usuario");
        const passwordInput = document.getElementById("password");
        const submitBtn = document.getElementById("submitBtn");
        const togglePasswordBtn = document.querySelector('.Password_input-password__button');
        const eyeIconWrapper = togglePasswordBtn?.querySelector('span');
        let isPasswordVisible = false;

        // Función para habilitar/deshabilitar el botón de enviar
        function validarFormulario() {
            const usuarioValido = usuarioInput.value.trim() !== "";
            const passwordNoVacio = passwordInput.value.trim() !== "";
            submitBtn.disabled = !(usuarioValido && passwordNoVacio);
        }

        usuarioInput.addEventListener("input", validarFormulario);
        passwordInput.addEventListener("input", validarFormulario);
        validarFormulario(); // Ejecutar al cargar

        // Mostrar/ocultar contraseña
        togglePasswordBtn?.addEventListener('click', () => {
            isPasswordVisible = !isPasswordVisible;
            passwordInput.type = isPasswordVisible ? 'text' : 'password';

            eyeIconWrapper.classList.toggle('svg--eye', isPasswordVisible);
            eyeIconWrapper.classList.toggle('svg--eye-hidden', !isPasswordVisible);

            eyeIconWrapper.innerHTML = isPasswordVisible ?
                `<svg viewBox="0 0 18.83105 11" width="20" height="20">
                    <ellipse cx="9.41549" cy="5.5" rx="2.37411" ry="2.49117"></ellipse>
                    <path d="M9.41553,11C5.03809,11,1.31445,7.03906.27734,5.82471L0,5.5l.27734-.32471C1.31445,3.96143,5.03809,0,9.41553,0,13.791,0,17.5166,3.96094,18.55371,5.17529L18.83105,5.5l-.27734.32471C17.5166,7.03906,13.791,11,9.41553,11ZM1.32324,5.5C2.57275,6.88477,5.78857,10,9.41553,10c3.62646,0,6.84228-3.11523,8.09228-4.5C16.25781,4.11475,13.042,1,9.41553,1,5.78857,1,2.57275,4.11475,1.32324,5.5Z"></path>
                </svg>` :
                `<svg viewBox="0 0 18.83105 12.87469" width="20" height="20">
                    <path d="M18.55371,5.77533C17.5166,4.561,13.791.6,9.415.6A8.26832,8.26832,0,0,0,6.6322,1.116l.78461.78454A7.08766,7.08766,0,0,1,9.415,1.6c3.627,0,6.84277,3.11474,8.09277,4.5A17.8194,17.8194,0,0,1,14.372,8.85577l.71374.71369a19.0434,19.0434,0,0,0,3.468-3.14423L18.83105,6.1Z"></path>
                    <path d="M13.26428,9.52747,11.33307,7.55786,7.97455,4.13263,6.22418,2.34747l-.73651-.7511L3.92242,0l-.714.70007L4.577,2.09583A18.45961,18.45961,0,0,0,.27734,5.77533L0,6.1l.27734.32519C1.31445,7.6391,5.03809,11.6,9.415,11.6a8.74763,8.74763,0,0,0,3.63623-.86164l2.09467,2.13629.714-.70007-1.873-1.91028ZM1.32324,6.1a17.94969,17.94969,0,0,1,3.971-3.27271L7.34,4.91376A2.46694,2.46694,0,0,0,7.6424,7.75452a2.2748,2.2748,0,0,0,2.96307.4895l1.70026,1.734C6.54523,12.57184,1.32324,6.1,1.32324,6.1Z"></path>
                </svg>`;
        });

        // Modal de beneficios
        document.getElementById('show-benefits-btn').addEventListener('click', function () {
            if (document.querySelector('.ModalBenefits_modal-benefits')) return;

            const modalHTML = `
                <div role="dialog" aria-modal="true" aria-hidden="false" aria-labelledby="modalTitle"
                    class="ModalBenefits_modal-benefits modal modal--day modal--default Modal_modal Modal_modal--day fade-enter-done">
                    <div class="modal__space Modal_modal__space"></div>
                    <div class="modal__content Modal_modal__content">
                        <div class="modal__inner Modal_modal__inner">
                            <button type="button" class="modal__close Modal_modal__close">
                                <span class="svg svg--cross" aria-hidden="true" style="width: 12px; height: 12px;">
                                    <svg viewBox="0 0 10.19239 10.19239" width="12" height="12">
                                        <path d="M10.04594.14645h0a.5.5,0,0,1,0,.7071L6.51041,4.38909a.5.5,0,0,1-.70711,0h0a.5.5,0,0,1,0-.70711L9.33883.14645A.5.5,0,0,1,10.04594.14645Z"></path>
                                        <path d="M4.38909,5.8033h0a.5.5,0,0,1,0,.70711L.85355,10.04594a.5.5,0,0,1-.7071,0h0a.5.5,0,0,1,0-.70711L3.682,5.8033A.5.5,0,0,1,4.38909,5.8033Z"></path>
                                        <path d="M10.04594,10.04594h0a.5.5,0,0,1-.70711,0L5.8033,6.51041a.5.5,0,0,1,0-.70711h0a.5.5,0,0,1,.70711,0l3.53553,3.53553A.5.5,0,0,1,10.04594,10.04594Z"></path>
                                        <path d="M4.38909,4.38909h0a.5.5,0,0,1-.70711,0L.14645.85355a.5.5,0,0,1,0-.7071h0a.5.5,0,0,1,.7071,0L4.38909,3.682A.5.5,0,0,1,4.38909,4.38909Z"></path>
                                    </svg>
                                </span>
                                <span class="u-visually-hidden">Close</span>
                            </button>
                            <h3 id="modalTitle" class="heading Heading_heading Heading_heading--h3 Heading_heading--day Heading_heading--book">
                                Beneficios de la cuenta
                            </h3>
                            <div class="divider Divider_divider Divider_divider--day">
                                <span class="Divider_divider__bullet"></span>
                                <span class="Divider_divider__center">
                                    <span class="Divider_divider__bullet"></span>
                                    <span class="Divider_divider__center-bullet"></span>
                                    <span class="Divider_divider__bullet"></span>
                                </span>
                                <span class="Divider_divider__bullet"></span>
                            </div>
                            <div class="user-auth-list UserAuthList_user-auth-list">
                                <div class="UserAuthList_user-auth-list__row">
                                    <div class="fresnel-container fresnel-greaterThanOrEqual-L UserAuthList_user-auth-list__row--media"></div>
                                    <div class="fresnel-container fresnel-lessThan-L ">
                                        <div class="UserAuthList_user-auth-list__row-container">
                                            <div class="UserAuthList_user-auth-list__icon">
                                                <span class="svg svg--profile-bold" aria-hidden="true" style="width: 14px; height: 16px;">
                                                    <svg viewBox="0 0 13.92 16" width="14" height="16">
                                                        <path d="M7,8a4,4,0,1,1,4-4A4,4,0,0,1,7,8ZM7,1.4A2.6,2.6,0,1,0,9.6,4,2.61,2.61,0,0,0,7,1.4Z"></path>
                                                        <path d="M7,16a20.22,20.22,0,0,1-4-.39L.68,15.14l-.16-.27c-.41-.67-.6-1.2-.28-1.72a1.63,1.63,0,0,1,.65-.6l4-2a4.7,4.7,0,0,1,4.2,0l4,2a1.56,1.56,0,0,1,.65.6A1.58,1.58,0,0,1,14,14v.49l-3,1.12A20.22,20.22,0,0,1,7,16ZM1.57,13.89l1.74.34a18.79,18.79,0,0,0,7.32,0l1.58-.59L8.47,11.75a3.3,3.3,0,0,0-2.94,0l-4,2h0Z"></path>
                                                    </svg>
                                                </span>
                                            </div>
                                            <div class="UserAuthList_user-auth-list__content">
                                                <p class="UserAuthList_user-auth-list__text text Text_text Text_text--paragraph Text_text--day Text_text--s Text_text--book">
                                                    Utiliza un perfil para todas las plataformas de la Escuela de Negocios ESAM
                                                </p>
                                                <span class="u-visually-hidden">.</span>
                                            </div>
                                        </div>
                                        <ul class="platform-list undefined">
                                            <li class="PlatformList_platform-list__item">
                                                <figure class="PlatformList_platform-list__img" aria-hidden="true">
                                                    <img alt="placeholder" src="../images/moodle.webp" srcset="../images/moodle.webp 2x">
                                                </figure>
                                                <p class="text Text_text Text_text--paragraph Text_text--day Text_text--s Text_text--book">
                                                    Plataforma Moodle
                                                </p>
                                                <span class="u-visually-hidden">.</span>
                                            </li>
                                            <li class="PlatformList_platform-list__item">
                                                <figure class="PlatformList_platform-list__img" aria-hidden="true">
                                                    <img alt="placeholder" src="../images/cc-isotipo_2.svg" srcset="../images/cc-isotipo_2.svg 2x">
                                                </figure>
                                                <p class="text Text_text Text_text--paragraph Text_text--day Text_text--s Text_text--book">
                                                    Scientific Universe
                                                </p>
                                                <span class="u-visually-hidden">.</span>
                                            </li>
                                            <li class="PlatformList_platform-list__item">
                                                <figure class="PlatformList_platform-list__img" aria-hidden="true">
                                                    <img alt="placeholder" src="images/tc-isotipo.svg" srcset="images/tc-isotipo.svg 2x">
                                                </figure>
                                                <p class="text Text_text Text_text--paragraph Text_text--day Text_text--s Text_text--book">
                                                    Tesis.com
                                                </p>
                                                <span class="u-visually-hidden">.</span>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div class="UserAuthList_user-auth-list__row">
                                    <div class="fresnel-container fresnel-greaterThanOrEqual-L UserAuthList_user-auth-list__row--media "></div>
                                    <div class="fresnel-container fresnel-lessThan-L ">
                                        <div class="UserAuthList_user-auth-list__row-container">
                                            <div class="UserAuthList_user-auth-list__icon">
                                                <span class="svg svg--following" aria-hidden="true" style="width: 18px; height: 18px;">
                                                    <svg viewBox="0 0 17.40039 19.60889" width="18" height="18">
                                                        <path d="M14.78027,19.60889H2.62012A2.62329,2.62329,0,0,1,0,16.98877V8.16162A2.623,2.623,0,0,1,2.62012,5.5415H14.78027a2.62329,2.62329,0,0,1,2.62012,2.62012v8.82715A2.6236,2.6236,0,0,1,14.78027,19.60889ZM2.62012,6.94189A1.22074,1.22074,0,0,0,1.40039,8.16162v8.82715A1.22074,1.22074,0,0,0,2.62012,18.2085H14.78027A1.22074,1.22074,0,0,0,16,16.98877V8.16162a1.22074,1.22074,0,0,0-1.21973-1.21973Z"></path>
                                                        <path d="M15.10059,4.0918H2.30029a.7002.7002,0,0,1,0-1.40039h12.8003a.7002.7002,0,0,1,0,1.40039Z"></path>
                                                        <path d="M13.5,1.40039H3.90039A.7002.7002,0,0,1,3.90039,0H13.5a.7002.7002,0,1,1,0,1.40039Z"></path>
                                                        <path d="M7.8623,15.04932H7.855a.70138.70138,0,0,1-.5-.21778L5.64111,13.02979a.70008.70008,0,0,1,1.01465-.96485l1.21729,1.28027,2.959-2.98046a.7002.7002,0,0,1,.99414.98632L8.35889,14.84229A.69787.69787,0,0,1,7.8623,15.04932Z"></path>
                                                    </svg>
                                                </span>
                                            </div>
                                            <div class="UserAuthList_user-auth-list__content">
                                                <p class="UserAuthList_user-auth-list__text text Text_text Text_text--paragraph Text_text--day Text_text--s Text_text--book">
                                                    Guarda el contenido que te interesa para verlo más tarde en cualquiera de tus dispositivos
                                                </p>
                                                <span class="u-visually-hidden">.</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="UserAuthList_user-auth-list__row">
                                    <div class="fresnel-container fresnel-greaterThanOrEqual-L UserAuthList_user-auth-list__row--media "></div>
                                    <div class="fresnel-container fresnel-lessThan-L ">
                                        <div class="UserAuthList_user-auth-list__row-container">
                                            <div class="UserAuthList_user-auth-list__icon">
                                                <span class="svg svg--bookmark" aria-hidden="true" style="width: 16px; height: 16px;">
                                                    <svg viewBox="0 0 9 11.15723" width="16" height="16">
                                                        <path d="M7.7998,11.15723a1.20234,1.20234,0,0,1-.78906-.2959L4.5,8.66406,1.99023,10.86035A1.20021,1.20021,0,0,1,0,9.957V2.1001A2.10221,2.10221,0,0,1,2.1001,0H6.90039A2.1018,2.1018,0,0,1,9,2.1001V9.957A1.20115,1.20115,0,0,1,7.7998,11.15723ZM4.5,7.33594,7.668,10.1084A.20887.20887,0,0,0,8,9.957V2.1001A1.10112,1.10112,0,0,0,6.90039,1H2.1001A1.10154,1.10154,0,0,0,1,2.1001V9.957a.19873.19873,0,0,0,.04834.13086.20214.20214,0,0,0,.28418.01953Z"></path>
                                                    </svg>
                                                </span>
                                            </div>
                                            <div class="UserAuthList_user-auth-list__content">
                                                <p class="UserAuthList_user-auth-list__text text Text_text Text_text--paragraph Text_text--day Text_text--s Text_text--book">
                                                    Usa el botón de Seguir para encontrar contenido sugerido que te pueda interesar
                                                </p>
                                                <span class="u-visually-hidden">.</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal__space Modal_modal__space"></div>
                    <div class="modal__background Modal_modal__background"></div>
                </div>
            `;

            const wrapper = document.createElement('div');
            wrapper.innerHTML = modalHTML;

            const benefitsContainer = document.querySelector('.signin_page-sign-in__benefits');
            benefitsContainer.parentNode.insertBefore(wrapper, benefitsContainer.nextSibling);

            wrapper.querySelector('.modal__close').addEventListener('click', () => {
                wrapper.remove();
            });
        });

        // Modal de olvidar contraseña
        document.addEventListener("DOMContentLoaded", () => {
            const forgotBtn = document.getElementById("forgot-password-btn");
            const modalsContainer = document.getElementById("modals-container");

            const forgotModalHTML = `
                <div id="forgot-password-modal"
                    role="dialog"
                    aria-modal="true"
                    aria-hidden="false"
                    aria-labelledby="modalTitle modalDescription"
                    class="ModalForgotPassword_modal-forgot-password modal modal--day modal--default Modal_modal Modal_modal--day fade-enter-done">
                    <div class="modal__space Modal_modal__space"></div>
                    <div class="modal__content Modal_modal__content">
                        <div class="modal__inner Modal_modal__inner">
                            <button type="button" class="modal__close Modal_modal__close">
                                <span class="svg svg--cross" aria-hidden="true" style="width: 12px; height: 12px;">
                                    <svg viewBox="0 0 10.19239 10.19239" width="12" height="12">
                                        <path d="M10.04594.14645h0a.5.5,0,0,1,0,.7071L6.51041,4.38909a.5.5,0,0,1-.70711,0h0a.5.5,0,0,1,0-.70711L9.33883.14645A.5.5,0,0,1,10.04594.14645Z"></path>
                                        <path d="M4.38909,5.8033h0a.5.5,0,0,1,0,.70711L.85355,10.04594a.5.5,0,0,1-.7071,0h0a.5.5,0,0,1,0-.70711L3.682,5.8033A.5.5,0,0,1,4.38909,5.8033Z"></path>
                                        <path d="M10.04594,10.04594h0a.5.5,0,0,1-.70711,0L5.8033,6.51041a.5.5,0,0,1,0-.70711h0a.5.5,0,0,1,.70711,0l3.53553,3.53553A.5.5,0,0,1,10.04594,10.04594Z"></path>
                                        <path d="M4.38909,4.38909h0a.5.5,0,0,1-.70711,0L.14645.85355a.5.5,0,0,1,0-.7071h0a.5.5,0,0,1,.7071,0L4.38909,3.682A.5.5,0,0,1,4.38909,4.38909Z"></path>
                                    </svg>
                                </span>
                                <span class="u-visually-hidden">Cerrar</span>
                            </button>
                            <div class="forgot-password ModalForgotPassword_forgot-password">
                                <h4 id="modalTitle" class="ModalForgotPassword_forgot-password__title heading Heading_heading Heading_heading--h4 Heading_heading--day Heading_heading--book">
                                    ¿Olvidaste tu contraseña?
                                </h4>
                                <p id="modalDescription" class="ModalForgotPassword_forgot-password__text text Text_text Text_text--paragraph Text_text--day Text_text--m Text_text--book">
                                    <span class="u-visually-hidden">.</span>
                                    Introduce tu correo, y te enviaremos instrucciones para restablecer tu contraseña.
                                </p>
                                <div class="divider Divider_divider Divider_divider--day">
                                    <span class="Divider_divider__bullet Divider_divider__bullet--day"></span>
                                    <span class="Divider_divider__center Divider_divider__center--day">
                                        <span class="Divider_divider__bullet Divider_divider__bullet--day"></span>
                                        <span class="Divider_divider__center-bullet Divider_divider__center-bullet--day"></span>
                                        <span class="Divider_divider__bullet Divider_divider__bullet--day"></span>
                                    </span>
                                    <span class="Divider_divider__bullet"></span>
                                </div>
                                <form method="POST" class="ModalForgotPassword_forgot-password__form">
                                    <div class="form-row FormRow_form-row FormRow_form-row--columns">
                                        <div class="form-field FormField_form-field">
                                            <label class="form-field-label FormFieldLabel_form-field-label" for="fp-email">
                                                <p class="text Text_text Text_text--eyebrow Text_text--day Text_text--m Text_text--semi-bold">Email</p>
                                            </label>
                                            <div class="input-email undefined input Input_input">
                                                <input id="fp-email" type="email" name="email" value>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="ModalForgotPassword_forgot-password__buttons">
                                        <button id="sendResetBtn" type="submit" class="ModalForgotPassword_forgot-password__button-send button-pill-primary ButtonPill_button-pill-primary ButtonPill_button-pill-primary--m" disabled>
                                            <div class="ButtonPill_button-pill-primary__background-wrapper">
                                                <span class="button-pill-primary__background ButtonPill_button-pill-primary__background"></span>
                                            </div>
                                            <span class="button-pill-content Content_button-pill-content Content_button-pill-content--icon-left">
                                                <div class="Content_button-pill-content__mask">
                                                    <span class="Content_button-pill-content__label button-pill-content__label">Enviar enlace</span>
                                                    <span aria-hidden="true" class="Content_button-pill-content__label button-pill-content__label">Enviar enlace</span>
                                                </div>
                                            </span>
                                        </button>
                                        <button type="button" class="ModalForgotPassword_forgot-password__button-cancel">Cancelar</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                    <div class="modal__space Modal_modal__space"></div>
                    <div class="modal__background Modal_modal__background"></div>
                </div>
            `;

            forgotBtn.addEventListener("click", () => {
                modalsContainer.innerHTML = forgotModalHTML;

                const modal = document.getElementById("forgot-password-modal");
                const closeBtn = modal.querySelector(".modal__close");
                const cancel = modal.querySelector(".ModalForgotPassword_forgot-password__button-cancel");
                const modalInner = modal.querySelector(".Modal_modal__content");
                const fpEmailInput = modal.querySelector("#fp-email");
                const sendResetBtn = document.getElementById("sendResetBtn");

                function validarForgotForm() {
                    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fpEmailInput.value);
                    sendResetBtn.disabled = !emailValido;
                }

                fpEmailInput.addEventListener("input", validarForgotForm);
                validarForgotForm();

                closeBtn.addEventListener("click", () => {
                    modal.remove();
                });

                cancel.addEventListener("click", () => {
                    modal.remove();
                });

                modalInner.addEventListener("click", e => {
                    e.stopPropagation();
                });

                modal.addEventListener("click", e => {
                    e.preventDefault();
                    modal.remove();
                });
            });
        });
        </script>
    </body>
</html>