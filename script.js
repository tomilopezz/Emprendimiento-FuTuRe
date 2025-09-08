function carrito(){
    window.location.href="carrito.html"
}

var listaProductos = [
    {"nombre":"iPhone 16", "precio": 1400},
    {"nombre":"iPhone 16 Pro", "precio": 1772},
    {"nombre":"iPhone 16 Pro Max", "precio": 1429},
    {"nombre":"iPhone 15", "precio": 1280},
    {"nombre":"Samsung Galaxy A16 5G", "precio": 190},
    {"nombre":"AirPods Pro", "precio": 371}
]

var listaCarrito = []

function agregarAlCarrito(numero){
    if (numero == 1){
        listaCarrito.push(listaProductos[numero - 1])
    }else if (numero == 2){
        listaCarrito.push(listaProductos[numero - 1])
    }else if (numero == 3){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 4){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 5){
        listaCarrito.push(listaProductos[numero - 1])
    }else if(numero == 6){
        listaCarrito.push(listaProductos[numero - 1])
    }
    localStorage.clear();
    localStorage.setItem("lista", JSON.stringify(listaCarrito));
    
}

