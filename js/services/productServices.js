export async function obtenerProductos(){
    try{
        const response = await fetch("./data/data.json");
        if (!response.ok){
            throw new Error(response.status);
        }
        const data = await response.json();
        return data;
    }
    catch(e){
        console.log(e.message);
    }
}