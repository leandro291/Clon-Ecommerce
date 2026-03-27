import { guardarCarrito,obtenerCarrito } from "../services/cartServices.js";
import { actualizarNumeroCompras } from "../utils/dom-utils.js";

const contenedorTotal = document.querySelector("#total");
const numeroCantidad = document.querySelector("#numero");
const carritoVacio = document.querySelector("#cart-empty");
const botonComprarCarrito = document.querySelector("#cart-buy");
const carritoAcciones = document.querySelector("#cart-actions");
const carritoComprado = document.querySelector("#cart-success");
const botonVaciarCarrito = document.querySelector("#cart-clear");
const carritoProductos = document.querySelector("#cart-products");

let carritoDeCompras = obtenerCarrito();

export function cargarProductos(){
    if (carritoDeCompras && carritoDeCompras.length>0){
    
        carritoVacio.classList.add("disabled");
        carritoProductos.classList.remove("disabled");
        carritoAcciones.classList.remove("disabled");
        carritoComprado.classList.add("disabled");
    
        carritoProductos.innerHTML = ""

        carritoDeCompras.forEach((producto) =>{

            const div = document.createElement("div");

            div.classList.add("cart-product")
            div.innerHTML = `
                <img class="cart-products__image" src="${producto.imagen}" alt="${producto.titulo}">
                <div class="cart-details">
                    <p class="cart-details__small">Titutlo</p>
                    <h3 class="cart-details__title">${producto.titulo}</h3>
                </div>
                <div class="cart-details">
                    <p class="cart-details__small">Cantidad</p>
                    <h3 class="cart-details__title">${producto.cantidad}</h3>
                </div>
                <div class="cart-details">
                    <p class="cart-details__small">Precio</p>
                    <h3 class="cart-details__title">$${producto.precio}</h3>
                </div>
                <button class="cart-products__delete" id=${producto.id}><i class="bi bi-trash-fill"></i></button>
            `
            carritoProductos.append(div);

        })
    }
    else{

        carritoVacio.classList.remove("disabled");
        carritoComprado.classList.add("disabled");
        carritoAcciones.classList.add("disabled");
        carritoProductos.classList.add("disabled");

    }
    actualizarNumeroCompras(numeroCantidad);
    actualizarTotal();
    botonesEliminar();
}

cargarProductos();

// Logica de botones del carrito

function eliminarProducto(e){
    const idBoton = e.currentTarget.id;
    const indice = carritoDeCompras.findIndex((producto) => producto.id == idBoton);
    
    carritoDeCompras.splice(indice,1);
    
    guardarCarrito(carritoDeCompras);
    cargarProductos();
}

function actualizarTotal(){
    const totalCalculado = carritoDeCompras.reduce((acumulador,producto) => acumulador + producto.cantidad * producto.precio,0);
    contenedorTotal.innerHTML = `$${Math.round(totalCalculado)}`;
}

function vaciarCarrito(){
    carritoDeCompras = [];
    guardarCarrito(carritoDeCompras);
    cargarProductos();    
}

function comprarCarrito(){
    
    carritoDeCompras = [];
    guardarCarrito(carritoDeCompras);
    actualizarNumeroCompras(numeroCantidad);
    
    carritoVacio.classList.add("disabled");
    carritoAcciones.classList.add("disabled");
    carritoProductos.classList.add("disabled");
    carritoComprado.classList.remove("disabled");
}

// Botones del Carrito

function botonesEliminar(){
    
    const botonesEliminarProducto = document.querySelectorAll(".cart-products__delete")
    botonesEliminarProducto.forEach((boton) =>{
        boton.addEventListener("click",eliminarProducto);
    })
}

botonVaciarCarrito.addEventListener("click",vaciarCarrito)
botonComprarCarrito.addEventListener("click",comprarCarrito);