// VARIABLES GLOBALES
let currentGarment = 'remera-over';
let currentColor = 'white';
let currentSize = 'L';
let cart = [];

// ELEMENTOS DOM
const baseImage = document.getElementById('base-image');
const previewBg = document.getElementById('preview-bg');
const uploadInput = document.getElementById('upload-design');
const overlayImage = document.getElementById('design-overlay');
const cartModal = document.getElementById('cart-modal');
const cartCount = document.getElementById('cart-count');

// 1. LÓGICA DEL PERSONALIZADOR

// Función para cambiar color y gestionar contraste
function changeColor(color) {
    currentColor = color;
    
    // Aquí idealmente cargarías una imagen real: `assets/${currentGarment}-${color}.png`
    // Como demo, usaré un placeholder coloreado o filtros si tuviera imagenes reales
    // Simulamos cambio de imagen con placeholder:
    const hexMap = {
        white: 'ffffff', black: '000000', red: 'aa1111', 
        blue: '1111aa', pink: 'f5c0c0', beige: 'f5f5dc', brown: '5d4037'
    };
    
    // Color de texto opuesto para contraste en el placeholder
    const textHex = (color === 'white' || color === 'beige' || color === 'pink') ? '000000' : 'ffffff';
    
    baseImage.src = `https://via.placeholder.com/600x600/${hexMap[color]}/${textHex}?text=${currentGarment.toUpperCase()}`;

    // Cambiar fondo si la prenda es muy clara para que se vea bien
    if (color === 'white' || color === 'beige') {
        previewBg.style.backgroundColor = '#333'; // Fondo oscuro
    } else {
        previewBg.style.backgroundColor = '#f5f5f5'; // Fondo claro
    }
}

// Escuchar cambios en tipo de prenda
document.getElementById('garment-select').addEventListener('change', (e) => {
    currentGarment = e.target.value;
    changeColor(currentColor); // Refrescar imagen con nuevo tipo
});

// Manejo de Talles (Estilo visual)
document.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        currentSize = this.innerText;
    });
});

// Cargar diseño del usuario
uploadInput.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            overlayImage.src = event.target.result;
            overlayImage.style.display = 'block';
        }
        reader.readAsDataURL(file);
    }
});

// 2. LÓGICA DEL CARRITO

function toggleCart() {
    cartModal.classList.toggle('open');
}

function updateCartUI() {
    const container = document.getElementById('cart-items-container');
    cartCount.innerText = cart.length;
    
    if (cart.length === 0) {
        container.innerHTML = '<p>El carrito está vacío.</p>';
        return;
    }

    let html = '';
    let total = 0;
    
    cart.forEach((item, index) => {
        html += `
            <div style="display:flex; justify-content:space-between; margin-bottom:15px; border-bottom:1px solid #eee; padding-bottom:10px;">
                <div>
                    <strong>${item.name}</strong><br>
                    <small>${item.desc}</small>
                </div>
                <div>$${item.price}</div>
            </div>
        `;
        total += item.price;
    });

    container.innerHTML = html + `<div style="text-align:right; margin-top:20px;"><strong>Total: $${total}</strong></div>`;
}

// Agregar desde personalizador
function addToCartCustom() {
    // Validar si subió diseño o es liso
    let desc = `Talle: ${currentSize} | Color: ${currentColor}`;
    if (uploadInput.files.length > 0) desc += ' | Con Diseño Personalizado';

    cart.push({
        name: currentGarment.toUpperCase().replace('-', ' '),
        price: 35000, // Precio base ejemplo
        desc: desc
    });
    
    alert("Agregado al carrito!");
    updateCartUI();
    toggleCart();
}

// Agregar botones generales (Basics y Diseños)
document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        // Buscar datos del producto en el HTML (padre)
        const card = this.closest('.product-card');
        const title = card.querySelector('h3').innerText;
        const priceStr = card.querySelector('.price').innerText.replace('$','').replace('.','');
        
        cart.push({
            name: title,
            price: parseInt(priceStr),
            desc: 'Producto de catálogo'
        });
        
        alert("Agregado al carrito!");
        updateCartUI();
    });
});

// 3. FILTROS BÁSICOS
function filterBasics(type) {
    const products = document.querySelectorAll('#basics .product-card');
    const buttons = document.querySelectorAll('.category-tabs .tab-btn');
    
    // Estilo botones
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    products.forEach(prod => {
        if (type === 'all' || prod.dataset.type === type) {
            prod.style.display = 'block';
        } else {
            prod.style.display = 'none';
        }
    });

    // --- FUNCIÓN PARA ENVIAR PEDIDO POR WHATSAPP ---
function finalizarCompra() {
    // 1. Validar que haya cosas en el carrito
    if (cart.length === 0) {
        alert("El carrito está vacío. Agrega productos antes de comprar.");
        return;
    }

    const tuNumero = "5493834094720";

    // 3. Crear el mensaje
    let mensaje = "Hola Diecisiete04! 👋 Quiero confirmar el siguiente pedido:\n\n";
    let total = 0;

    cart.forEach((producto, index) => {
        mensaje += `🔹 *${producto.name}*\n`;
        mensaje += `   ${producto.desc}\n`;
        mensaje += `   Precio: $${producto.price}\n\n`;
        total += producto.price;
    });

    mensaje += `💰 *TOTAL A PAGAR: $${total}*\n\n`;
    mensaje += "Quedo a la espera de los datos para realizar el pago/transferencia.";

    // 4. Codificar el mensaje para que funcione en la URL (transforma espacios y enters)
    const mensajeCodificado = encodeURIComponent(mensaje);

    // 5. Abrir WhatsApp
    const url = `https://wa.me/${tuNumero}?text=${mensajeCodificado}`;
    window.open(url, '_blank');
}
}