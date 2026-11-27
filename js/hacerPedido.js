// 1. RECUPERAR EL PEDIDO ARMADO DE LA PÁGINA ANTERIOR
let pedidoGuardado = localStorage.getItem("pedidoArmado")
let textoDetalle = document.getElementById("detalle-guardado")
let selectorRapido = document.getElementById("selector-rapido")

if (pedidoGuardado) {
    // Si el usuario viene de armar-pedido.html, mostramos su selección
    textoDetalle.textContent = pedidoGuardado
} else {
    // Si entró directo a hacer-pedido.html, activamos el selector rápido
    textoDetalle.textContent = "Aún no armaste un pedido personalizado. Elige una opción abajo:"
    selectorRapido.style.display = "block"
}

// 2. MOSTRAR U OCULTAR EL CAMPO DIRECCIÓN SEGÚN ENTREGA
function mostrarCampoDireccion() {
    let entrega = document.getElementById("entrega").value
    let bloqueDireccion = document.getElementById("bloque-direccion")

    if (entrega === "delivery") {
        bloqueDireccion.style.display = "block"
    } else {
        bloqueDireccion.style.display = "none"
    }
}

// 3. VALIDAR DATOS Y MOSTRAR EL RESUMEN FINAL (DOM)
function procesarPedido(event) {
    // Evitamos que la página se recargue al enviar el formulario
    event.preventDefault()

    // Obtenemos los valores ingresados por el usuario
    let nombre = document.getElementById("nombre").value.trim()
    let telefono = document.getElementById("telefono").value.trim()
    let entrega = document.getElementById("entrega").value
    let direccion = document.getElementById("direccion").value.trim()
    let pago = document.getElementById("pago").value
    let notas = document.getElementById("notas").value.trim()

    let cajaErrores = document.getElementById("mensajes-error")
    cajaErrores.innerHTML = "" // Limpiamos errores anteriores

    //VALIDACIONES OBLIGATORIAS
    let errores = []

    if (nombre.length < 3) {
        errores.push("• Ingresa un nombre y apellido válido (mínimo 3 letras).")
    }

    if (telefono.length !== 9 || isNaN(telefono)) {
        errores.push("• Ingresa un número de celular válido de 9 dígitos.")
    }

    if (entrega === "delivery" && direccion.length < 5) {
        errores.push("• Por favor, escribe una dirección válida para el delivery.")
    }

    // Si hay algún error, lo mostramos en el HTML y detenemos el proceso
    if (errores.length > 0) {
        for (let i = 0; i < errores.length; i++) {
            cajaErrores.innerHTML += `<p>${errores[i]}</p>`
        }
        return
    }

    // --- CÁLCULO DEL IMPORTE FINAL ---
    let descripcionProducto = ""
    let montoProductos = 0

    if (pedidoGuardado) {
        descripcionProducto = pedidoGuardado;
        // Extraemos el número después de "Total: S/ "
        let partes = pedidoGuardado.split("Total: S/ ")
        montoProductos = parseFloat(partes[1])
    } else {
        let selectRapido = document.getElementById("producto-rapido")
        descripcionProducto = selectRapido.options[selectRapido.selectedIndex].text
        montoProductos = parseFloat(selectRapido.value)
    }

    // USO DE OPERADOR TERNARIO (Requisito de la tabla 4.2 del documento)
    let costoEnvio = (entrega === "delivery") ? 5.00 : 0.00
    let textoEntrega = (entrega === "delivery") ? `Delivery (${direccion})` : "Recojo en tienda"
    let totalPagar = montoProductos + costoEnvio

    // --- MOSTRAR EL RESUMEN EN EL HTML (Manipulación del DOM) ---
    let boleta = document.getElementById("contenido-boleta")
    boleta.innerHTML = `
        <p><strong>Cliente:</strong> ${nombre}</p>
        <p><strong>Teléfono:</strong> ${telefono}</p>
        <p><strong>Pedido:</strong> ${descripcionProducto}</p>
        <p><strong>Entrega:</strong> ${textoEntrega}</p>
        <p><strong>Costo de envío:</strong> S/ ${costoEnvio.toFixed(2)}</p>
        <p><strong>Método de pago:</strong> ${pago}</p>
        <p><strong>Notas:</strong> ${notas !== "" ? notas : "Ninguna"}</p>
        <h4>Importe Total a Pagar: S/ ${totalPagar.toFixed(2)}</h4>
    `

    // Ocultamos el formulario y mostramos la boleta confirmada
    document.getElementById("form-cliente").style.display = "none"
    document.getElementById("resumen-final").style.display = "block"
}

// 4. REINICIAR PARA UN NUEVO PEDIDO
function nuevoPedido() {
    localStorage.removeItem("pedidoArmado")
    window.location.href = "armarPedido.html"
}
