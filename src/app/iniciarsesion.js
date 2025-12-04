// CÓDIGO JS MÁS ROBUSTO Y FINAL PARA src/app/js/iniciarsesion.js

document.addEventListener('DOMContentLoaded', function() {
    // 1. Obtener los elementos por sus IDs
    const loginPrompt = document.getElementById('login-prompt'); 
    const loginSuccess = document.getElementById('login-success'); 
    const btnIniciar = document.getElementById('btn-iniciar'); 

    // 2. Función para cambiar la vista
    function mostrarExito() {
        if (!loginPrompt || !loginSuccess) {
            console.error("ERROR: No se encontraron los contenedores HTML (login-prompt o login-success).");
            return;
        }
        
        // 🔑 CLAVE: Oculta la pantalla inicial y muestra la de éxito
        loginPrompt.classList.add('hidden'); 
        loginSuccess.classList.remove('hidden'); 
        
        // Esto permite que las animaciones CSS se ejecuten (si están definidas)
        loginSuccess.style.opacity = 1;
    }

    // 3. Asignar el evento de clic
    if (btnIniciar) {
        btnIniciar.addEventListener('click', mostrarExito);
    } else {
        console.error("ERROR: No se encontró el botón 'btn-iniciar'.");
    }
});