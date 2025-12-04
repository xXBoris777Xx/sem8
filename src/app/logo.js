// CÓDIGO PARA src/app/js/informacion.js

document.addEventListener('DOMContentLoaded', function() {
    // 1. Obtener los elementos del DOM
    const logoTrigger = document.getElementById('logo-trigger');
    const modal = document.getElementById('personal-modal');
    const closeBtn = document.querySelector('.close-btn');

    // 2. Función para mostrar el modal al hacer clic en el logo
    if (logoTrigger) {
        logoTrigger.addEventListener('click', function(event) {
            // Previene que el enlace recargue la página
            event.preventDefault(); 
            modal.style.display = 'block';
        });
    }

    // 3. Función para cerrar el modal al hacer clic en la 'x'
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
        });
    }

    // 4. Función para cerrar el modal si el usuario hace clic fuera de él
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
});