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

export const eliminarProducto = (id) => {
    // lo trae del localStorage
    const carrito = obtenerCarrito()

    // sliple => elimina un índice de un array
    carrito.splice(id,1);

    // persisto los cambios enviando ese nuevo carrito al storage
    guardarCarrito(carrito);

    // actualizo la cantidad 
    actualizarContador(carrito);

    // informo al usuario con una ventana emergente
    mostrarMensaje("Se quito el producto del carrito");
};

export const vaciarCarrito = () => {
    // confirm retorna un boolean
    const confirmacion = confirm("Se eliminara el carrito de forma total. ¿Confirma la operación?");
    
    if (confirmacion) {
        eliminarCarritoStorage();
        actualizarContador([]);
        mostrarMensaje("Se elimino el carrito");
        return
    }
    mostrarMensaje("Operación canacelada");
};