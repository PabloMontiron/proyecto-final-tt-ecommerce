import { obtenerCarrito } from "./storage.js";
import { eliminarProducto, vaciarCarrito } from "./funcionesCarrito.js";
import { actualizarContador } from "./ui.js";

const renderizarCarrito = () => {
    const carrito = obtenerCarrito();
    actualizarContador(carrito);

    //
    const carritoLista = document.getElementById("carrito-lista");
    const contadorItems = document.getElementById("contador-items-carrito");

    carritoLista.innerHTML = "";

    if (contadorItems) {
        contadorItems.textContent = `${carrito.length}`;
    }

    if (!carrito.length) {
        const contenedorMensaje = document.createElement("div");
        contenedorMensaje.classList.add("contenedor-mensaje");

        const mensaje = document.createElement("p");
        mensaje.classList.add("mensaje-carrito-vacio");
        mensaje.textContent = "No tenes ningun producto en el carrito";
        contenedorMensaje.append(mensaje);

        carritoLista.append(contenedorMensaje);
        return;
    }

    carrito.forEach((producto, i) => {
        const card = document.createElement("article");
        card.classList.add("section-carrito__item");
        //
        const img = document.createElement("img");
        img.classList.add("section-carrito__img");
        img.src = `../${producto.imagen}`;
        img.alt = producto.nombre;
        //
        const titulo = document.createElement("div");
        titulo.classList.add("section-carrito__detalle-item");
        //
        const nombre = document.createElement("p");
        nombre.classList.add("section-carrito__nombre");
        nombre.textContent = producto.nombre;

        const precio = document.createElement("p");
        precio.classList.add("section-carrito__precio-unitario");
        precio.textContent = producto.precio;

        titulo.append(nombre,precio);

        // pildora ( - cant + )
        const pildora = document.createElement("div");
        pildora.classList.add("section-carrito__pildora");

        const btnPildoraQuita = document.createElement("button");
        btnPildoraQuita.classList.add("section-carrito__btn-cant");
        btnPildoraQuita.type = "button";
        btnPildoraQuita.textContent = "-";

        const cantAct = document.createElement("span");
        cantAct.classList.add("section-carrito__cant-actual");
        cantAct.textContent = "1"; // falta de tiempo, deberia ser dinamico ... 

        const btnPildoraAgrega = document.createElement("button");
        btnPildoraAgrega.classList.add("section-carrito__btn-cant");
        btnPildoraAgrega.type = "button";
        btnPildoraAgrega.textContent = "+";
        //
        pildora.append(btnPildoraQuita,cantAct,btnPildoraAgrega);
        //
        const subTotal = document.createElement("p");
        subTotal.classList.add("section-carrito__subtotal");
        subTotal.textContent = producto.precio;

        // btn - eliminar item
        const btnEliminarItem = document.createElement("button");
        btnEliminarItem.classList.add("section-carrito__btn-eliminar");
        btnEliminarItem.type = "button";

        const iconoTrash = document.createElement("i");
        iconoTrash.classList.add("fa-regular","fa-trash-can");
        btnEliminarItem.append(iconoTrash);  

        iconoTrash.addEventListener("click", () => {
            eliminarProducto(i);
            renderizarCarrito();
        })

        card.append(img,titulo,pildora,subTotal,btnEliminarItem);
        carritoLista.append(card);
    });

    const vaciarCarrito = document.createElement("button");
    vaciarCarrito.classList.add("section-carrito__vaciar");
    vaciarCarrito.textContent = "Vaciar carrito";

    vaciarCarrito.addEventListener("click", () => {
        vaciarCarrito();
        renderizarCarrito();
    });
    carritoLista.append(vaciarCarrito);
}

document.addEventListener("DOMContentLoaded", () => {
    renderizarCarrito();
})

