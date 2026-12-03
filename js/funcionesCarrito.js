import {
    guardarCarrito,
    obtenerCarrito,
    eliminarCarritoStorage,
} from "./storage.js";

import {
    actualizarContador,
    mostrarMensaje,
} from "./ui.js";

export const agregarAlCarrito = (producto) => {
    const carrito = obtenerCarrito();
    // agrego el prod al array del programa
    carrito.push(producto);
    // persisto los cambios enviando ese nuevo carrito al storage
    guardarCarrito(carrito);
    // actualizo la cantidad 
    actualizarContador(carrito);
    mostrarMensaje("Se agrego el producto al carrito");
};

export const eliminarProducto = (indice) => {
    const carrito = obtenerCarrito();
    carrito.splice(indice,1);
    // persisto los cambios enviando ese nuevo carrito al storage
    guardarCarrito(carrito);
    // actualizo la cantidad 
    actualizarContador(carrito);
    mostrarMensaje("Se quito el producto del carrito");
};

export const vaciarCarrito = () => {
    const confirmacion = confirm("Se eliminara el carrito de forma total. ¿Confirma la operación?");
    if (confirmacion) {
        eliminarCarritoStorage();
        actualizarContador([]);
        mostrarMensaje("Se elimino el carrito");
        return
    }
    mostrarMensaje("Operación canacelada");
};