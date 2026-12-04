export const actualizarContador = (carrito) => {
    const contador = document.getElementById("contador-carrito");
    if (contador) {
        // agregar condicon con cero
        contador.textContent = carrito.length;
    }
};

export const mostrarMensaje = (texto) => {
    alert(texto);
};