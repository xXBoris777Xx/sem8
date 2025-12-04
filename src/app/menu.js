// =========================================
// 1. LÓGICA DE ANIMACIÓN (TU CÓDIGO)
// =========================================
const items = document.querySelectorAll(".fade-in");

function animar() {
    items.forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 100) {
            el.classList.add("visible");
        }
    });
}

window.addEventListener("scroll", animar);
animar();

// =========================================
// 2. LÓGICA DEL CARRITO (NUEVO CÓDIGO)
// =========================================

// A. Seleccionamos los elementos clave
const botonesAgregar = document.querySelectorAll('.btn-add');
const elementoTotal = document.getElementById('total-precio');
const botonPagar = document.getElementById('btn-pagar');

// B. Variable que lleva la cuenta
let cuentaTotal = 0;

// C. Función para añadir productos al hacer clic
botonesAgregar.forEach(boton => {
    boton.addEventListener('click', () => {
        // Obtenemos el precio como número (parseFloat)
        const precio = parseFloat(boton.dataset.precio);
        const nombre = boton.dataset.nombre;
        
        // Sumamos y actualizamos el total en la variable
        cuentaTotal += precio;
        
        // Actualizamos la interfaz de usuario (el texto en la barra)
        elementoTotal.textContent = '$' + cuentaTotal.toFixed(2);

        // Mensaje de confirmación en la consola (para no molestar al usuario)
        console.log(`Añadido: ${nombre}. Nuevo total: $${cuentaTotal.toFixed(2)}`);
    });
});


// D. Funcionalidad del botón PAGAR (Respuesta a la pregunta anterior)
botonPagar.addEventListener('click', () => {
    // La opción correcta era A) window.location.href!
    if (cuentaTotal > 0) {
        // Redireccionar a la página de pago
        window.location.href = 'pagar.html'; 
    } else {
        alert("Tu carrito está vacío. ¡Añade algo delicioso antes de pagar!");
    }
});