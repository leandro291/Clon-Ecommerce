import { obtenerCarrito } from "../services/cartServices.js";

export const actualizarNumeroCompras = (referencia) =>{

    let carritoDeCompras = obtenerCarrito();

    const numero = carritoDeCompras.reduce((acumulador,producto) => acumulador + producto.cantidad,0)
    referencia.innerText = numero
    
}
