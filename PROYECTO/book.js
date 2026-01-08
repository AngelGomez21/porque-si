// Clase Libro
class Libro {
    #titulo;
    #autor;
    #precio;

    constructor(titulo, autor, precio) {
        this.#titulo = titulo;
        this.#autor = autor;
        this.#precio = precio;
    }

    get titulo() {
        return this.#titulo;
    }

    set titulo(nuevoTitulo) {
        this.#titulo = nuevoTitulo;
    }

    get autor() {
        return this.#autor;
    }

    set autor(nuevoAutor) {
        this.#autor = nuevoAutor;
    }

    get precio() {
        return this.#precio;
    }

    set precio(nuevoPrecio) {
        this.#precio = nuevoPrecio;
    }

    obtenerInformacion() {
        return `Título: ${this.titulo}, Autor: ${this.autor}, Precio: $${this.precio.toFixed(2)}`;
    }
}

class Comic extends Libro {

    constructor(titulo, autor, precio) {
        super(titulo, autor, precio);
    }

    obtenerInformacion() {
        return `${super.obtenerInformacion()}`;
    }
}

class CarritoDeCompras {
    #productos;

    constructor() {
        this.#productos = [];
    }

    agregarProducto(producto, cantidad) {
        this.#productos.push({ producto, cantidad });
    }

    mostrarProductos() {
        console.log(this.#productos);
    }

    calcularTotal() {
        return this.#productos
            .reduce((total, item) => total + item.producto.precio * item.cantidad, 0);
    }

    imprimirRecibo() {
        const total = this.calcularTotal();
        
        let Recibo = this.#productos.map(item => {
            return `${item.producto.obtenerInformacion()},  
            Cantidad a comprar: x ${item.cantidad} = $${(item.producto.precio * item.cantidad).toFixed(2)}`;
        }).join('\n');

        console.log(
        "\x1b[36m%s\x1b[0m",`
        **************************
        **  RECIBO DE COMPRA    **
        **************************
        
        ${Recibo}
        
        --------------------------
        Total a pagar: $${total.toFixed(2)}
        --------------------------
        
        ¡Gracias por su compra!
        `);
    }
}

const libro1 = new Libro('1984', 'George Orwell', 350);
const comic1 = new Comic('The Killing Joke', 'Alan Moore', 150);

const carrito = new CarritoDeCompras();
carrito.agregarProducto(comic1, 1);
carrito.agregarProducto(libro1, 2);
carrito.imprimirRecibo();