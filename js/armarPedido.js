// FUNCIÓN PRINCIPAL: CALCULA EL PRECIO Y EVALÚA PROMOCIONES
function calcularCotizacion() {
    let producto = document.getElementById("producto").value
    let tamano = document.getElementById("tamano").value
    let cantidad = parseInt(document.getElementById("cantidad").value)
    let codigo = document.getElementById("codigo").value.trim().toUpperCase()

    // Checkboxes de complementos
    let extraVela = document.getElementById("extra-vela").checked
    let extraDedicatoria = document.getElementById("extra-dedicatoria").checked
    let extraManjar = document.getElementById("extra-manjar").checked

    // Elementos donde mostraremos mensajes en la página
    let textoError = document.getElementById("mensaje-error")
    let textoPromo = document.getElementById("mensaje-promo")
    textoError.textContent = ""
    textoPromo.textContent = ""

    // 2. VALIDAR QUE LA CANTIDAD SEA VÁLIDA (if / else)
    if (isNaN(cantidad) || cantidad <= 0) {
        textoError.textContent = "⚠️ Por favor, ingresa una cantidad válida (mínimo 1)."
        document.getElementById("subtotal").textContent = "S/ 0.00"
        document.getElementById("descuento").textContent = "S/ 0.00"
        document.getElementById("total").textContent = "S/ 0.00"
        return
    }

        // 3. DETERMINAR PRECIO BASE USANDO SWITCH (Los 18 productos)
    let precioBase = 0
    let nombreProducto = ""
    let categoriaProducto = ""

    switch (producto) {
        //6 PANES
        case "pan-frances":
            precioBase = 0.40; nombreProducto = "Pan Francés"; categoriaProducto = "panes"; break
        case "pan-yema":
            precioBase = 0.50; nombreProducto = "Pan de Yema"; categoriaProducto = "panes"; break
        case "pan-ciabatta":
            precioBase = 0.60; nombreProducto = "Pan Ciabatta"; categoriaProducto = "panes"; break
        case "pan-integral":
            precioBase = 0.60; nombreProducto = "Pan Integral"; categoriaProducto = "panes"; break
        case "pan-caracol":
            precioBase = 0.70; nombreProducto = "Pan Caracol"; categoriaProducto = "panes"; break
        case "pan-molde":
            precioBase = 6.50; nombreProducto = "Pan de Molde Casero"; categoriaProducto = "panes"; break

        //6 TORTAS
        case "torta-chocolate":
            precioBase = 45.00; nombreProducto = "Torta de Chocolate"; categoriaProducto = "tortas"; break
        case "torta-tres-leches":
            precioBase = 48.00; nombreProducto = "Torta Tres Leches"; categoriaProducto = "tortas"; break
        case "torta-selva-negra":
            precioBase = 50.00; nombreProducto = "Torta Selva Negra"; categoriaProducto = "tortas"; break
        case "torta-helada":
            precioBase = 40.00; nombreProducto = "Torta Helada"; categoriaProducto = "tortas"; break
        case "torta-zanahoria":
            precioBase = 46.00; nombreProducto = "Torta de Zanahoria"; categoriaProducto = "tortas"; break
        case "queque-naranja":
            precioBase = 22.00; nombreProducto = "Queque de Naranja"; categoriaProducto = "tortas"; break

        //6 POSTRES
        case "alfajor-maicena":
            precioBase = 2.50; nombreProducto = "Alfajor de Maicena"; categoriaProducto = "postres"; break
        case "pie-limon":
            precioBase = 6.00; nombreProducto = "Pie de Limón"; categoriaProducto = "postres"; break
        case "empanada-carne":
            precioBase = 4.50; nombreProducto = "Empanada de Carne"; categoriaProducto = "postres"; break
        case "crema-volteada":
            precioBase = 5.50; nombreProducto = "Crema Volteada"; categoriaProducto = "postres"; break
        case "pionono-manjar":
            precioBase = 4.00; nombreProducto = "Pionono de Manjar"; categoriaProducto = "postres"; break
        case "milhojas":
            precioBase = 5.00; nombreProducto = "Milhojas"; categoriaProducto = "postres"; break
    }


    // 4. SUMAR ADICIONAL POR TAMAÑO / PRESENTACIÓN
    let extraTamaño = 0
    if (tamano === "mediano") {
        extraTamaño = 5.00
    } else if (tamano === "familiar") {
        extraTamaño = 12.00
    }

    // 5. SUMAR COMPLEMENTOS MARCADOS
    let totalExtras = 0
    if (extraVela) {
        totalExtras += 3.00
    }
    if (extraDedicatoria) {
        totalExtras += 2.00
    }
    if (extraManjar) {
        totalExtras += 4.00
    }

    // 6. CALCULAR SUBTOTAL
    let subtotal = ((precioBase + extraTamaño) * cantidad) + totalExtras
    let descuento = 0

        // 7. EVALUAR LAS OFERTAs
    if (codigo === "MAGIA15") {
        if (categoriaProducto === "tortas") {
            descuento = subtotal * 0.15
            textoPromo.textContent = "✅ ¡Código MAGIA15 aplicado! Tienes 15% de descuento en tortas y queques."
        } else {
            textoPromo.textContent = "ℹ️ El código MAGIA15 solo aplica para tortas y queques."
        }
    } 
    else if (categoriaProducto === "panes" && producto !== "pan-molde" && cantidad >= 10) {
        descuento = 1.00
        textoPromo.textContent = "✅ ¡Promoción Desayuno Mágico! Por llevar 10 o más panes tienes S/ 1.00 de descuento."
    } 
    else if (codigo !== "") {
        textoPromo.textContent = "❌ El código ingresado no es válido. Prueba con MAGIA15."
    }


    // 8. CALCULAR TOTAL FINAL
    let totalFinal = subtotal - descuento

    document.getElementById("subtotal").textContent = "S/ " + subtotal.toFixed(2)
    document.getElementById("descuento").textContent = "- S/ " + descuento.toFixed(2)
    document.getElementById("total").textContent = "S/ " + totalFinal.toFixed(2)

    // Retornamos los datos por si el usuario presiona "Continuar a Hacer Pedido"
    return {
        producto: nombreProducto,
        cantidad: cantidad,
        total: totalFinal.toFixed(2)
    };
}

// FUNCIÓN GUARDA EL RESUMEN PARA LA PÁGINA 4
function guardarYContinuar() {
    let resumen = calcularCotizacion()
    
    // Si el cálculo es válido, guardamos el dato en localStorage (mencionado en sección 10 del PDF)
    // y llevamos al usuario a la última página: hacer-pedido.html
    if (resumen) {
        localStorage.setItem("pedidoArmado", `${resumen.cantidad}x ${resumen.producto} (Total: S/ ${resumen.total})`)
        window.location.href = "hacerPedido.html"
    }
}

calcularCotizacion()
