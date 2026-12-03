// Estado y configuración exclusivos del Plan Importador.
(() => {
    const TASA_DOLAR = 3.59;
    const RECARGO_FIJO_IMPORTADOR =5.56;
    const MAX_PERFUMES = 30;

    let listaPerfumes = [];
    let precioCalculadoActual = 0;
    let siguienteId = 1;

    const inputNombre = document.getElementById('nombreImportador');
    const inputPrecioUsd = document.getElementById('precioUsdImportador');
    const inputCantidad = document.getElementById('cantidadImportador');
    const previewDiv = document.getElementById('previewResultImportador');
    const txtResultadoUnitario = document.getElementById('resultadoUnitarioImportador');
    const contenedorLista = document.getElementById('listaPerfumesImportador');
    const txtTotal = document.getElementById('montoTotalImportador');
    const txtContador = document.getElementById('contadorItemsImportador');

    function calcular() {
        const dolares = parseFloat(inputPrecioUsd.value);

        if (isNaN(dolares) || dolares <= 0) {
            alert('Por favor, ingresa un precio en dólares válido.');
            return;
        }

        if (listaPerfumes.length >= MAX_PERFUMES) {
            alert(`Has alcanzado el límite máximo de ${MAX_PERFUMES} perfumes.`);
            return;
        }

        // Plan Importador: (precio en USD + 6) × tasa del dólar.
        precioCalculadoActual = (dolares + RECARGO_FIJO_IMPORTADOR) * TASA_DOLAR;
        txtResultadoUnitario.innerText = `S/ ${precioCalculadoActual.toFixed(2)}`;
        previewDiv.classList.replace('preview-hidden', 'preview-visible');
    }

    function agregar() {
        const nombre = inputNombre.value.trim() || `Perfume ${listaPerfumes.length + 1}`;
        const cantidadIngresada = parseInt(inputCantidad.value, 10);
        const cantidad = isNaN(cantidadIngresada) || cantidadIngresada <= 0 ? 1 : cantidadIngresada;

        listaPerfumes.push({
            id: siguienteId++,
            nombre,
            precioSoles: precioCalculadoActual,
            cantidad
        });

        inputNombre.value = '';
        inputPrecioUsd.value = '';
        inputCantidad.value = '';
        previewDiv.classList.replace('preview-visible', 'preview-hidden');
        inputNombre.focus();
        actualizarInterfaz();
    }

    function actualizarInterfaz() {
        contenedorLista.replaceChildren();
        let sumaTotal = 0;

        listaPerfumes.forEach((perfume) => {
            const subtotal = perfume.precioSoles * perfume.cantidad;
            sumaTotal += subtotal;

            const tarjeta = document.createElement('div');
            tarjeta.className = 'item-card';
            const info = document.createElement('div');
            info.className = 'item-info';
            const nombre = document.createElement('span');
            nombre.className = 'item-name';
            nombre.textContent = perfume.nombre;
            const detalles = document.createElement('span');
            detalles.className = 'item-details';
            detalles.textContent = `${perfume.cantidad} x S/ ${perfume.precioSoles.toFixed(2)} = `;
            const total = document.createElement('b');
            total.textContent = `S/ ${subtotal.toFixed(2)}`;
            detalles.appendChild(total);
            info.append(nombre, detalles);

            const eliminar = document.createElement('button');
            eliminar.className = 'btn-delete';
            eliminar.textContent = '✕';
            eliminar.setAttribute('aria-label', `Eliminar ${perfume.nombre}`);
            eliminar.addEventListener('click', () => {
                listaPerfumes = listaPerfumes.filter((item) => item.id !== perfume.id);
                actualizarInterfaz();
            });

            tarjeta.append(info, eliminar);
            contenedorLista.appendChild(tarjeta);
        });

        txtTotal.innerText = `S/ ${sumaTotal.toFixed(2)}`;
        txtContador.innerText = listaPerfumes.length;
    }

    document.getElementById('btnCalcularImportador').addEventListener('click', calcular);
    document.getElementById('btnAgregarImportador').addEventListener('click', agregar);
})();
