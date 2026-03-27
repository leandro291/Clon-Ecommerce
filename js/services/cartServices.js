export const obtenerCarrito = () =>{
    const carritoDeComprasLS = localStorage.getItem("productos-carrito");
    return carritoDeComprasLS ? JSON.parse(carritoDeComprasLS) : [];
}

export const guardarCarrito = (carrito) =>{
    localStorage.setItem("productos-carrito", JSON.stringify(carrito));
}