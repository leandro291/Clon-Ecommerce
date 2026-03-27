import { obtenerProductos } from "../services/productServices.js";
import { actualizarNumeroCompras } from "../utils/dom-utils.js";
import { obtenerCarrito, guardarCarrito } from "../services/cartServices.js";

const parametrosDelURL = new URLSearchParams(window.location.search);
const idDelProducto = parametrosDelURL.get("id");

const productos = await obtenerProductos();

const numeroCantidad = document.querySelector("#numero");
const contenedorProducto = document.querySelector("#product-details")
const productoLocalizado = productos.find((producto) => producto.id === idDelProducto);

function cargarProducto(){

    contenedorProducto.innerHTML = "";

    const div = document.createElement("div");
    div.classList.add("container");
    div.innerHTML = `
        <div class="product-visualize">
            <img class="product-visualize__imagen" src="${productoLocalizado.imagen}" alt="${productoLocalizado.titulo}">
        </div>

        <div class="product-info">
            <div class="product-info__details">
                <h1 class="product-info__title">${productoLocalizado.titulo}</h1>
                <p class="product-info__price">$ ${productoLocalizado.precio}<span class="product-info__small">Precio</span></p>
                <p class="product-info__description">${productoLocalizado.descripcion}</p>
            </div>
            <div class="product-actions">
                <input class="product-actions__input" type="number" value="1" min="1"/>
                <button id="${productoLocalizado.id}" class="product-actions__button">Agregar al carrito</button>
            </div> 
    `
    contenedorProducto.append(div);
}

cargarProducto();

let carritoDeCompras = obtenerCarrito();

const idBotonAgregar = document.querySelector(".product-actions__button");
idBotonAgregar.addEventListener("click",agregarProducto);

function agregarProducto(e){

    const cantidadAumentada= document.querySelector(".product-actions__input")
    const cantidadInt = parseInt(cantidadAumentada.value);

    const idProducto = e.currentTarget.id;
    const buscarProducto = productos.find((producto) => producto.id === idProducto);
    const productoEncontrado = carritoDeCompras.some((producto) => producto.id === idProducto)

    if (productoEncontrado){
        const index = carritoDeCompras.findIndex((producto) => producto.id === idProducto);
        carritoDeCompras[index].cantidad += cantidadInt;
    }
    else{
        buscarProducto.cantidad = cantidadInt;
        carritoDeCompras.push({
            ...buscarProducto, cantidad: cantidadInt
        });
    }

    alert("Producto agregado correctamente")

    guardarCarrito(carritoDeCompras);
    actualizarNumeroCompras(numeroCantidad)
}

actualizarNumeroCompras(numeroCantidad);