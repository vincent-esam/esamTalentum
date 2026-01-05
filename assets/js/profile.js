/* ===========================
   Tabs del Perfil
=========================== */

const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.tab;

    tabButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    tabContents.forEach((c) => {
      c.classList.remove("active");
      if (c.id === target) c.classList.add("active");
    });
  });
});

/* Animación inicial de completitud */
window.addEventListener("load", () => {
  const bar = document.querySelector(".completion-progress");
  if (bar) {
    setTimeout(() => {
      bar.style.width = bar.style.width || "86%";
    }, 300);
  }
});

// ===========================
// Funcionalidad del Modal
// ===========================

// Elementos de la modal
const openModalBtn = document.getElementById("openProfileModal");
const modal = document.getElementById("profileModal");
const closeModalX = document.getElementById("closeModalX");
const closeModalBtn = document.getElementById("closeModalBtn");
const profileForm = document.getElementById("profileForm");
const submitBtn = document.getElementById("submitBtn");
const formMessage = document.getElementById("formMessage");

// Funciones para abrir/cerrar modal
function openModal() {
  modal.classList.remove("hidden");
  modal.classList.add("show");
  document.body.style.overflow = "hidden"; // Prevenir scroll
}

function closeModal() {
  modal.classList.remove("show");
  modal.classList.add("hidden");
  document.body.style.overflow = "auto";
  
  // Limpiar mensajes
  if (formMessage) {
    formMessage.innerHTML = "";
    formMessage.className = "form-message";
  }
  
  // Resetear formulario (opcional, si quieres)
  // profileForm.reset();
}

// Event Listeners para abrir/cerrar
if (openModalBtn) {
  openModalBtn.addEventListener("click", openModal);
}

if (closeModalX) {
  closeModalX.addEventListener("click", closeModal);
}

if (closeModalBtn) {
  closeModalBtn.addEventListener("click", closeModal);
}

// Cerrar modal al hacer clic fuera del contenido
if (modal) {
  modal.addEventListener("click", function(e) {
    if (e.target === modal) {
      closeModal();
    }
  });
}

// Cerrar modal con tecla ESC
document.addEventListener("keydown", function(e) {
  if (e.key === "Escape" && modal && modal.classList.contains("show")) {
    closeModal();
  }
});

// Preview de imagen
const fotoInput = document.getElementById("fotografia");
const imgPreview = document.getElementById("imgPreview");

if (fotoInput && imgPreview) {
  fotoInput.addEventListener("change", function(e) {
    const file = e.target.files[0];
    if (file) {
      // Validar tamaño (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        alert("La imagen debe ser menor a 2MB");
        this.value = ""; // Limpiar input
        return;
      }
      
      // Validar tipo
      const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/gif"];
      if (!validTypes.includes(file.type)) {
        alert("Formato no permitido. Use JPG, PNG o GIF");
        this.value = "";
        return;
      }
      
      imgPreview.src = URL.createObjectURL(file);
    }
  });
}

// Manejo del envío del formulario con AJAX
if (profileForm && submitBtn) {
  profileForm.addEventListener("submit", function(e) {
    e.preventDefault();
    
    // Validar formulario
    if (!this.checkValidity()) {
      // Mostrar mensajes de validación nativos
      this.reportValidity();
      return;
    }
    
    // Mostrar loading en botón
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Guardando...";
    submitBtn.disabled = true;
    
    // Crear FormData
    const formData = new FormData(this);
    
    // Mostrar mensaje de procesamiento
    if (formMessage) {
      formMessage.innerHTML = "<p>Procesando...</p>";
      formMessage.className = "form-message processing";
    }
    
    // Enviar por AJAX
    fetch(this.action, {
      method: "POST",
      body: formData
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Error en la respuesta del servidor");
        }
     return response.text().then((t) => {
  console.log("RAW RESPONSE:", t);
  return JSON.parse(t);
});
      })
      .then((data) => {
        if (formMessage) {
          if (data.success) {
            // Mostrar mensaje de éxito
            formMessage.innerHTML = `<p>✅ ${data.message}</p>`;
            formMessage.className = "form-message success";
            
            // Cerrar modal después de 2 segundos y recargar
            setTimeout(() => {
              closeModal();
              if (data.redirect) {
                window.location.href = data.redirect;
              } else {
                location.reload();
              }
            }, 2000);
          } else {
            // Mostrar mensaje de error
            formMessage.innerHTML = `<p>❌ ${data.message}</p>`;
            formMessage.className = "form-message error";
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
          }
        }
      })
      .catch((error) => {
        console.error("Error:", error);
        
        if (formMessage) {
          formMessage.innerHTML = "<p>❌ Error de conexión. Intente nuevamente.</p>";
          formMessage.className = "form-message error";
        }
        
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      });
  });
}

// Función auxiliar para mostrar notificaciones
function showNotification(message, type = "info") {
  // Si no existe un contenedor para notificaciones, crearlo
  let notificationContainer = document.getElementById("notification-container");
  
  if (!notificationContainer) {
    notificationContainer = document.createElement("div");
    notificationContainer.id = "notification-container";
    notificationContainer.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 10000;
    `;
    document.body.appendChild(notificationContainer);
  }
  
  // Crear notificación
  const notification = document.createElement("div");
  notification.style.cssText = `
    background: ${type === "success" ? "#4CAF50" : type === "error" ? "#f44336" : "#2196F3"};
    color: white;
    padding: 15px 20px;
    margin-bottom: 10px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    animation: slideIn 0.3s ease;
    max-width: 300px;
    word-wrap: break-word;
  `;
  
  notification.innerHTML = `
    <div style="display: flex; align-items: center; gap: 10px;">
      <span style="font-size: 18px;">
        ${type === "success" ? "✅" : type === "error" ? "❌" : "ℹ️"}
      </span>
      <span>${message}</span>
    </div>
  `;
  
  notificationContainer.appendChild(notification);
  
  // Auto-remover después de 5 segundos
  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease";
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }, 5000);
}

// Añadir estilos para animaciones de notificaciones
if (!document.querySelector("#notification-styles")) {
  const style = document.createElement("style");
  style.id = "notification-styles";
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    
    @keyframes slideOut {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(100%);
        opacity: 0;
      }
    }
    
    .form-message {
      padding: 12px;
      margin: 15px 0;
      border-radius: 8px;
      text-align: center;
      font-weight: 500;
    }
    
    .form-message.success {
      background-color: #d4edda;
      color: #155724;
      border: 1px solid #c3e6cb;
    }
    
    .form-message.error {
      background-color: #f8d7da;
      color: #721c24;
      border: 1px solid #f5c6cb;
    }
    
    .form-message.processing {
      background-color: #cce5ff;
      color: #004085;
      border: 1px solid #b8daff;
    }
  `;
  document.head.appendChild(style);
}