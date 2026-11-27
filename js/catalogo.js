const productos = [
    //6 PANES
    {
        nombre: "Pan Francés",
        categoria: "panes",
        descripcion: "Pan tradicional crocante por fuera y suave por dentro.",
        precio: 0.40,
        imagen: "img/pan-frances.jpg"
    },
    {
        nombre: "Pan de Yema",
        categoria: "panes",
        descripcion: "Pan dulce, esponjoso y ligeramente dorado.",
        precio: 0.50,
        imagen: "img/pan-yema.jpg"
    },
    {
        nombre: "Pan Ciabatta",
        categoria: "panes",
        descripcion: "Ideal para sándwiches, con corteza fina y miga aireada.",
        precio: 0.60,
        imagen: "img/Pan Ciabatta.jpg"
    },
    {
        nombre: "Pan Integral",
        categoria: "panes",
        descripcion: "Elaborado con harina integral y semillas nutritivas.",
        precio: 0.60,
        imagen: "img/Pan Integral.jpg"
    },
    {
        nombre: "Pan Caracol",
        categoria: "panes",
        descripcion: "Pan enrollado suave con un toque dulce de mantequilla.",
        precio: 0.70,
        imagen: "img/Pan Caracol.jpg"
    },
    {
        nombre: "Pan de Molde Casero",
        categoria: "panes",
        descripcion: "Bolsa de rebanadas suaves perfectas para el desayuno.",
        precio: 6.50,
        imagen: "img/Pan de Molde Casero.jpg"
    },

    //6 TORTAS
    {
        nombre: "Torta de Chocolate",
        categoria: "tortas",
        descripcion: "Bizcocho húmedo de cacao relleno de manjar y fudge.",
        precio: 45.00,
        imagen: "img/Torta de Chocolate.jpg"
    },
    {
        nombre: "Torta Tres Leches",
        categoria: "tortas",
        descripcion: "Bañada en tres tipos de leche y cubierta con merengue.",
        precio: 48.00,
        imagen: "img/Torta Tres Leches.jpg"
    },
    {
        nombre: "Torta Selva Negra",
        categoria: "tortas",
        descripcion: "Chocolate, crema chantilly y cerezas al marrasquino.",
        precio: 50.00,
        imagen: "img/Torta Selva Negra.jpg"
    },
    {
        nombre: "Torta Helada",
        categoria: "tortas",
        descripcion: "Capas refrescantes de gelatina de fresa y bizcochuelo.",
        precio: 40.00,
        imagen: "img/Torta Helada.jpg"
    },
    {
        nombre: "Torta de Zanahoria",
        categoria: "tortas",
        descripcion: "Queque especiado con nueces y cobertura de queso crema.",
        precio: 46.00,
        imagen: "img/Torta de Zanahoria.jpg"
    },
    {
        nombre: "Queque de Naranja",
        categoria: "tortas",
        descripcion: "Clásico queque casero aromático con jugo natural de naranja.",
        precio: 22.00,
        imagen: "img/Queque de Naranja.jpg"
    },

    //6 POSTRES
    {
        nombre: "Alfajor de Maicena",
        categoria: "postres",
        descripcion: "Galletas suaves unidas con manjar blanco y coco rallado.",
        precio: 2.50,
        imagen: "img/Alfajor de Maicena.jpg"
    },
    {
        nombre: "Pie de Limón",
        categoria: "postres",
        descripcion: "Base crocante con crema ácida de limón y merengue dorado.",
        precio: 6.00,
        imagen: "img/Pie de Limón.jpg"
    },
    {
        nombre: "Empanada de Carne",
        categoria: "postres",
        descripcion: "Masa dorada al horno rellena de carne sazonada y aceituna.",
        precio: 4.50,
        imagen: "img/Empanada de Carne.jpg"
    },
    {
        nombre: "Crema Volteada",
        categoria: "postres",
        descripcion: "Postre cremoso tradicional bañado en caramelo líquido.",
        precio: 5.50,
        imagen: "img/Crema Volteada.jpg"
    },
    {
        nombre: "Pionono de Manjar",
        categoria: "postres",
        descripcion: "Enrollado de bizcochuelo esponjoso relleno de manjar.",
        precio: 4.00,
        imagen: "img/Pionono de Manjar.jpg"
    },
    {
        nombre: "Milhojas",
        categoria: "postres",
        descripcion: "Capas crocantes de hojaldre intercaladas con manjar blanco.",
        precio: 5.00,
        imagen: "img/Milhojas.jpg"
    }
];

//FUNCION PARA MOSTRAR PRODUCTOS USANDO UN BUCLE FOR
function mostrarProductos(categoriaElegida) {
    const contenedor = document.getElementById("lista-productos")

    contenedor.innerHTML = ""

    // Recorremos toda la lista de productos uno por uno con 'for'
    for (let i = 0; i < productos.length; i++) {
        let item = productos[i]

        if (categoriaElegida === "todos" || item.categoria === categoriaElegida) {
            
            // Creamos el bloque HTML de cada tarjeta
            contenedor.innerHTML += `
                <article class="tarjeta-producto">
                    <img src="${item.imagen}" alt="${item.nombre}">
                    <h3>${item.nombre}</h3>
                    <p>${item.descripcion}</p>
                    <p class="precio"><strong>Precio: S/ ${item.precio.toFixed(2)}</strong></p>
                </article>
            `
        }
    }
}

mostrarProductos("todos");
