// --- SCRIPT PARA NAVBAR RESPONSIVE ---
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navLinks.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links li a").forEach(n => n.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navLinks.classList.remove("active");
    }));
}


// --- SCRIPT PARA MODAL ---
const modalOverlay = document.getElementById('modalOverlay');
const modal = document.getElementById('modal');

// Botones para abrir el modal (uno por cada tarjeta)
const openModalButtons = document.querySelectorAll('.btn-open');

// Elementos para cerrar el modal
const closeModalButton = document.getElementById('btnClose');
const modalActionButtion = document.getElementById('btnModalAction');


function openModal() {
    if (modalOverlay) {
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Evitar scroll de fondo
    }
}

function closeModal() {
    if (modalOverlay) {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = ''; // Restaurar scroll
    }
}

// Asignar evento de apertura a todos los botones "Ver Detalles"
openModalButtons.forEach(button => {
    button.addEventListener('click', openModal);
});


// Eventos para cerrar el modal
if (closeModalButton) {
    closeModalButton.addEventListener('click', closeModal);
}

if (modalActionButtion) {
    modalActionButtion.addEventListener('click', closeModal);
}

// Cerrar el modal al hacer clic en el overlay (fuera del contenido del modal)
if (modalOverlay) {
    modalOverlay.addEventListener('click', (event) => {
        if (event.target === modalOverlay) {
            closeModal();
        }
    });
}

// Cerrar el modal al presionar la tecla "Escape"
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
        closeModal();
    }
});
