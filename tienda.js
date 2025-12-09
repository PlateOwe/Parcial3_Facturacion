const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let productos = [];
let subtotal = 0;

function agregarProducto() {
    rl.question('Nombre del producto (o "fin" para terminar): ', (nombre) => {
        if (nombre.toLowerCase() === 'fin') {
            calcularTotal();
            return;
        }
        
        rl.question('Precio: $', (precioStr) => {
            rl.question('Cantidad: ', (cantidadStr) => {
                const precio = parseFloat(precioStr);
                const cantidad = parseInt(cantidadStr);
                
                const producto = {
                    nombre: nombre.trim(),
                    precio: precio,
                    cantidad: cantidad,
                    subtotal: precio * cantidad
                };
                
                productos.push(producto);
                subtotal += producto.subtotal;
                
                console.log(`✓ Agregado: ${producto.nombre} - $${producto.subtotal.toFixed(2)}`);
                agregarProducto();
            });
        });
    });
}

function calcularTotal() {
    const iva = subtotal * 0.13;  // 13% IVA El Salvador
    let total = subtotal + iva;
    
    // Descuentos según monto
    let descuento = 0;
    if (subtotal >= 100) descuento = total * 0.10;  // 10% si > $100
    else if (subtotal >= 50) descuento = total * 0.05;  // 5% si > $50
    
    total -= descuento;
    
    mostrarResumen(subtotal, iva, descuento, total);
}

function mostrarResumen(subtotal, iva, descuento, total) {
    console.log('\n' + '='.repeat(40));
    console.log('           RESUMEN DE FACTURA');
    console.log('='.repeat(40));
    
    productos.forEach((p, i) => {
        console.log(`${i+1}. ${p.nombre.padEnd(20)} x${p.cantidad}  $${p.subtotal.toFixed(2)}`);
    });
    
    console.log('-'.repeat(40));
    console.log(`SUBTOTAL:                       $${subtotal.toFixed(2)}`);
    console.log(`IVA (13%):                       $${iva.toFixed(2)}`);
    if (descuento > 0) console.log(`DESCUENTO:                      -$${descuento.toFixed(2)}`);
    console.log('='.repeat(40));
    console.log(`TOTAL A PAGAR:                  $${total.toFixed(2)}`);
    console.log('='.repeat(40));
    
    rl.close();
}

// Iniciar sistema
console.log('SISTEMA DE FACTURACIÓN - Tienda');
console.log('Ingresa los productos de la compra:\n');
agregarProducto();
