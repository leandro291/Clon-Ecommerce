import { obtenerProductos } from "../services/productServices.js";
import { actualizarNumeroCompras } from "../utils/dom-utils.js";

const numeroCantidadProductos = document.querySelector("#numero");
const botonesCategorias = document.querySelectorAll(".button-category");
const contenedorTodosProductos = document.querySelector("#products__grid");
const contenedorMejoresProductos = document.querySelector("#best-seller__grid");

function cargarProductos(listaProductos,contenedorProductos,claseReferencia){

    contenedorProductos.innerHTML = "";

    listaProductos.forEach((producto) =>{
        const article = document.createElement("article");
        article.classList.add(claseReferencia,"product-card")
        article.innerHTML= (
            `
                <a href="producto.html?id=${producto.id}" class="product-card__link">
                    <img class="product-card__image" src="${producto.imagen}" alt="${producto.titulo}">
                </a>
                <div class="product-card__content">
                    <h3 class="product-card__title">${producto.titulo}</h3>
                    <div class="product-card__details">
                        <span class="product-card__category">${producto.categoria.nombre}</span>
                        <span class="product-card__price">$${producto.precio}</span>
                    </div>
                </div>
            `
        )

        contenedorProductos.append(article);

    })
}

const productos = await obtenerProductos();
const productosBestSeller = productos.filter((producto) => producto.bestSeller === true);

cargarProductos(productos,contenedorTodosProductos,"products__item");
cargarProductos(productosBestSeller,contenedorMejoresProductos,"best-seller__item");

botonesCategorias.forEach((boton) => {
    boton.addEventListener("click", (e) => {

        const botonActual = e.currentTarget;
        const idBotonActual = botonActual.dataset.category;
        const contenedorPadre = botonActual.closest(".filters");

        contenedorPadre.querySelectorAll(".button-category").forEach((boton) => boton.classList.remove("filter-bold"));
        botonActual.classList.add("filter-bold");

        const contenedorDestino = contenedorPadre.nextElementSibling;
        const seccionDeProductos = contenedorPadre.classList.contains("products__filters");
        const claseItem = seccionDeProductos ? "products__item" : "best-seller__item";
        
        if (idBotonActual !== "all-products"){
            
            const productosPorCategoria = productos.filter((producto) => producto.categoria.id === idBotonActual)

            if (!seccionDeProductos){
                const mejoresProductos = productosPorCategoria.filter((producto) => producto.bestSeller === true);
                cargarProductos(mejoresProductos,contenedorDestino,claseItem)
            }
            else{
                cargarProductos(productosPorCategoria,contenedorDestino,claseItem)
            }
        }
        else{
            if (!seccionDeProductos){
                const mejoresProductos = productos.filter((producto) => producto.bestSeller === true);
                cargarProductos(mejoresProductos,contenedorDestino,claseItem)
            }
            else{
                cargarProductos(productos, contenedorDestino, claseItem);
            }
        }
    });
});

actualizarNumeroCompras(numeroCantidadProductos);