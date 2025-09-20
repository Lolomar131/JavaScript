document.addEventListener('DOMContentLoaded', () => {
    // Selecciona el botón para abrir el modal
    const abrirModalBtn = document.getElementById('abrir-modal-btn');
    
    // Selecciona el botón para cerrar el modal
    const cerrarModalBtn = document.getElementById('cerrar-modal-btn');

    // Selecciona el contenedor del modal
    const modalContainer = document.getElementById('modal-container');

    // Función para mostrar el modal
    abrirModalBtn.addEventListener('click', () => {
        modalContainer.style.display = 'flex';
    });

    // Función para ocultar el modal
    cerrarModalBtn.addEventListener('click', () => {
        modalContainer.style.display = 'none';
    });

    // Ocultar el modal si se hace clic fuera de la ventana
    modalContainer.addEventListener('click', (e) => {
        if (e.target === modalContainer) {
            modalContainer.style.display = 'none';
        }
    });
});