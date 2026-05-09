const productsDB = [
    {
        id: 1, name: "PUMA Men Printed Crew Neck Cotton Blend Green T-Shirt", category: "mens-tshirt", price: 25.99,
        sizes: ["XS", "S", "M", "L", "XL"], colors: ["Red", "Black", "Dark Olive"],
        images: [
            "ImagesData/mens/tshirt/PUMA Men Printed Crew Neck Cotton Blend Green T-Shirt/-original-imahg3uczbpsar5h.webp",
            "ImagesData/mens/tshirt/PUMA Men Printed Crew Neck Cotton Blend Green T-Shirt/-original-imahg3uczgsqxz79.webp",
            "ImagesData/mens/tshirt/PUMA Men Printed Crew Neck Cotton Blend Green T-Shirt/-original-imahg3uxkd6y5qgj.webp"
        ]
    },
    {
        id: 2, name: "U.S. POLO ASSN. Men Printed Crew Neck Pure Cotton Green", category: "mens-tshirt", price: 30.00,
        sizes: ["S", "M", "L"], colors: ["Green"],
        images: [
            "ImagesData/mens/tshirt/U.S. POLO ASSN. Men Printed Crew Neck Pure Cotton Green T-Shirt/m-udtshs0411-u-s-polo-assn-denim-co-original-imagsynk4qgw5dzm.webp",
            "ImagesData/mens/tshirt/U.S. POLO ASSN. Men Printed Crew Neck Pure Cotton Green T-Shirt/m-udtshs0411-u-s-polo-assn-denim-co-original-imagsynkjjua7y4c.webp"
        ]
    },
    {
        id: 3, name: "adidas Men Printed Polo Neck Cotton Blend", category: "mens-tshirt", price: 35.50,
        sizes: ["S", "M", "L", "XL"], colors: ["LGT GRE", "Black", "ONYX", "CONAVY"],
        images: [
            "ImagesData/mens/tshirt/adidas Men Printed Polo Neck Cotton Blend Grey T-Shirt/m-je9355-adidas-original-imahdfsygn6tunkg.webp",
            "ImagesData/mens/tshirt/adidas Men Printed Polo Neck Cotton Blend Grey T-Shirt/m-je9355-adidas-original-imahdfsyhhrghvg3.webp"
        ]
    },
    {
        id: 4, name: "IQRAAR Women Regular Fit Self Design Mandarin Collar", category: "women-shirts", price: 28.00,
        sizes: ["XS", "S", "M", "L", "XL", "XXL"], colors: ["Dark Blue", "Purple"],
        images: ["ImagesData/women/shirts/IQRAAR Women Regular Fit Self Design Mandarin Collar Casual Shirt/l-67iqtp-iqraar-original-imahmgphy6bhzydh.webp"]
    },
    {
        id: 5, name: "Your Style Women Regular Fit Solid Casual Shirt", category: "women-shirts", price: 22.00,
        sizes: ["S", "M", "L", "XL", "XXL"], colors: ["Coffee Brown", "Dark Green"],
        images: ["ImagesData/women/shirts/Your Style Women Regular Fit Solid Casual Shirt/-original-imahkyczyfhu4ccb.webp"]
    },
    {
        id: 6, name: "OneEnterprises Women Regular Fit Embroidered Solid Spread Collar", category: "women-shirts", price: 32.00,
        sizes: ["L", "XL"], colors: ["White"],
        images: [
            "ImagesData/women/shirts/OneEnterprises Women Regular Fit Embroidered, Solid Spread Collar Casual Shir/l-aone-wt-fl-04-oneenterprises-original-imahmtp8g4xjvw57.webp",
            "ImagesData/women/shirts/OneEnterprises Women Regular Fit Embroidered, Solid Spread Collar Casual Shir/l-aone-wt-fl-04-oneenterprises-original-imahmtp8qkvjvgcy.webp",
            "ImagesData/women/shirts/OneEnterprises Women Regular Fit Embroidered, Solid Spread Collar Casual Shir/l-aone-wt-fl-04-oneenterprises-original-imahmtp8yxxwqvdk.webp"
        ]
    },
    {
        id: 7, name: "VeBNoR Men Regular Fit Solid Spread Collar Casual Shirt", category: "mens-shirt", price: 26.50,
        sizes: ["S", "M", "L", "XL", "XXL"], colors: ["Aqua", "Army Green", "Black", "Green"],
        images: ["ImagesData/mens/shirt/VeBNoR Men Regular Fit Solid Spread Collar Casual Shirt/s-st2-vebnor-original-imahhy77mweh8zyp.webp"]
    },
    {
        id: 8, name: "DIMMY Men Regular Fit Checkered Button Down Collar", category: "mens-shirt", price: 24.00,
        sizes: ["S", "M", "L", "XL", "XXL"], colors: ["Pink", "Brown"],
        images: ["ImagesData/mens/shirt/DIMMY Men Regular Fit Checkered Button Down Collar Casual Shirt/l-chkesdsa07-dimmy-original-imahmfu3dxnyk8nc.webp"]
    },
    {
        id: 9, name: "BE IN TEXO FAB Women Banarasi Jacquard Saree", category: "women-saree", price: 45.00,
        sizes: ["Free Size"], colors: ["Royal Blue", "Dark Blue", "Lavender"],
        images: [
            "ImagesData/women/saree/BE IN TEXO FAB Woven Banarasi Jacquard, Cotton Blend Saree/Texo/free-vallabh(1).jpeg",
            "ImagesData/women/saree/BE IN TEXO FAB Woven Banarasi Jacquard, Cotton Blend Saree/Texo/free-vallabh(2).jpeg",
            "ImagesData/women/saree/BE IN TEXO FAB Woven Banarasi Jacquard, Cotton Blend Saree/Texo/free-vallabh(3).jpeg"
        ]
    },
    {
        id: 10, name: "Saanvi Embroidered Bollywood Georgette Saree", category: "women-saree", price: 50.00,
        sizes: ["Free Size"], colors: ["Green", "Orange", "Yellow"],
        images: [
            "ImagesData/women/saree/BE IN TEXO FAB Woven Banarasi Jacquard, Cotton Blend Saree/saanvi SolidPlain, Embroidered Bollywood Georgette Saree/free-trishul-light-1-green-saanvi-unstitched-original-imahh88ps5pdqxgp.webp",
            "ImagesData/women/saree/BE IN TEXO FAB Woven Banarasi Jacquard, Cotton Blend Saree/saanvi SolidPlain, Embroidered Bollywood Georgette Saree/free-trishul-light-1-green-saanvi-unstitched-original-imahh88py8utwg7.webp",
            "ImagesData/women/saree/BE IN TEXO FAB Woven Banarasi Jacquard, Cotton Blend Saree/saanvi SolidPlain, Embroidered Bollywood Georgette Saree/free-trishul-light-1-orange-saanvi-unstitched-original-imahh88pyq4pvp.webp"
        ]
    },
    {
        id: 11, name: " Cool Looking Pink Free Vallabhi Saree", category: "women-saree", price: 30.00,
        sizes: ["Free Size"], colors: ["Green", "Orange", "Yellow"],
        images: [
            "ImagesData/women/saree/BE IN TEXO FAB Woven Banarasi Jacquard, Cotton Blend Saree/FreeVallabhi/1.webp",
            "ImagesData/women/saree/BE IN TEXO FAB Woven Banarasi Jacquard, Cotton Blend Saree/FreeVallabhi/2.webp",
            "ImagesData/women/saree/BE IN TEXO FAB Woven Banarasi Jacquard, Cotton Blend Saree/FreeVallabhi/3.webp",

        ]
    },
    {
        id: 12, name: "Mast & Harbour Women Floral Print Round Neck Pure Cotton", category: "women-tshirts", price: 30.00,
        sizes: ["Free Size"], colors: ["Green", "Orange", "Yellow"],
        images: [
            "ImagesData/women/tshirts/Mast & Harbour Women Floral Print Round Neck Pure Cotton/1.webp",
            "ImagesData/women/tshirts/Mast & Harbour Women Floral Print Round Neck Pure Cotton/2.webp",

        ]
    },
    {
        id: 13, name: "SLENOR Women Solid Round Neck Pure Cotton Black T-Shirt", category: "women-tshirt", price: 30.00,
        sizes: ["Free Size"], colors: ["Green", "Orange", "Yellow"],
        images: [
            "ImagesData/women/tshirts/SLENOR Women Solid Round Neck Pure Cotton Black T-Shirt/1.webp",
            "ImagesData/women/tshirts/SLENOR Women Solid Round Neck Pure Cotton Black T-Shirt/2.webp",
            "ImagesData/women/tshirts/SLENOR Women Solid Round Neck Pure Cotton Black T-Shirt/3.webp",
            "ImagesData/women/tshirts/SLENOR Women Solid Round Neck Pure Cotton Black T-Shirt/4.webp",


        ]
    }
];

// App State
let cart = [];
let currentSelectedProduct = null;
let selectedSize = null;
let selectedColor = null;

// --- DOM Loading & Rendering ---
document.addEventListener('DOMContentLoaded', () => { renderProducts(productsDB); });

function renderProducts(products) {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = '';
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.onclick = () => openProductModal(product.id);
        card.innerHTML = `
            <img src="${product.images[0]}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/300x400?text=Image+Missing'">
            <div class="product-info-card">
                <h4>${product.name.substring(0, 25)}...</h4>
                <p>$${product.price.toFixed(2)}</p>
            </div>`;
        grid.appendChild(card);
    });
}

function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('active');
    document.getElementById('sidebar-overlay').classList.toggle('active');
}

function filterCategory(category) {
    let filtered = category === 'all' ? productsDB : productsDB.filter(p => p.category === category);
    document.getElementById('category-title').innerText = category.replace('-', ' ').toUpperCase();
    renderProducts(filtered);
    if (window.innerWidth < 768) toggleSidebar();
}

function handleSearch() {
    const query = document.getElementById('search-bar').value.toLowerCase();
    renderProducts(productsDB.filter(p => p.name.toLowerCase().includes(query)));
}

function openProductModal(productId) {
    currentSelectedProduct = productsDB.find(p => p.id === productId);
    selectedSize = selectedColor = null;
    document.getElementById('modal-product-title').innerText = currentSelectedProduct.name;
    document.getElementById('modal-product-price').innerText = `$${currentSelectedProduct.price.toFixed(2)}`;
    const mainImg = document.getElementById('main-product-image');
    mainImg.src = currentSelectedProduct.images[0];
    const thumbs = document.getElementById('thumbnail-container');
    thumbs.innerHTML = '';
    currentSelectedProduct.images.forEach(imgUrl => {
        const thumb = document.createElement('img');
        thumb.src = imgUrl;
        thumb.onclick = () => mainImg.src = imgUrl;
        thumbs.appendChild(thumb);
    });
    renderOptions('size-options', currentSelectedProduct.sizes, (val) => selectedSize = val);
    renderOptions('color-options', currentSelectedProduct.colors, (val) => selectedColor = val);
    document.getElementById('product-modal').classList.add('show');
}

function renderOptions(containerId, optionsList, callback) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    optionsList.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = opt;
        btn.onclick = () => {
            Array.from(container.children).forEach(c => c.classList.remove('selected'));
            btn.classList.add('selected');
            callback(opt);
        };
        container.appendChild(btn);
    });
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('show');
    if (modalId === 'ai-modal') stopCamera();
}

function addToCart() {
    if (!selectedSize || !selectedColor) return alert('Select Size and Color!');
    cart.push({ ...currentSelectedProduct, selectedSize, selectedColor });
    document.getElementById('cart-count').innerText = cart.length;
    closeModal('product-modal');
}

function openCart() {
    const container = document.getElementById('cart-items');
    container.innerHTML = cart.length ? '' : '<p>Empty Cart</p>';
    let total = 0;
    cart.forEach((item, i) => {
        total += item.price;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `<div><strong>${item.name.substring(0, 15)}</strong><br><small>${item.selectedSize}/${item.selectedColor}</small></div>
                         <div>$${item.price}</div><i class="fas fa-trash" onclick="removeFromCart(${i})"></i>`;
        container.appendChild(div);
    });
    document.getElementById('cart-total-price').innerText = total.toFixed(2);
    document.getElementById('cart-modal').classList.add('show');
}

function removeFromCart(i) { cart.splice(i, 1); document.getElementById('cart-count').innerText = cart.length; openCart(); }

// ==========================================
// AI MODE: CAMERA & OPENAI API INTEGRATION
// ==========================================
let mediaStream = null;

// ---> NEW API KEY ADDED HERE <---
const API_KEY = "AIzaSyCtfjI4aEJANUXA-nn9tDyB-mk2QGAkTt8";
function openAIModal() { document.getElementById('ai-modal').classList.add('show'); startCamera(); }
/*
curl "" \
  -H 'Content-Type: application/json' \
  -H 'X-goog-api-key: AIzaSyCtfjI4aEJANUXA-nn9tDyB-mk2QGAkTt8' \
  -X POST \
  -d '{
    "contents": [
      {
        "parts": [
          {
            "text": "Explain how AI works in a few words"
          }
        ]
      }
    ]
  }'
  */
async function startCamera() {
    try {
        mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
        document.getElementById('camera-feed').srcObject = mediaStream;
    } catch (e) { document.getElementById('ai-result').innerText = "Camera error. Please allow camera permissions."; }
}

function stopCamera() { if (mediaStream) mediaStream.getTracks().forEach(t => t.stop()); }

async function capturePhoto() {
    const video = document.getElementById('camera-feed');
    const canvas = document.getElementById('camera-canvas');
    const resDiv = document.getElementById('ai-result');

    if (!mediaStream) return;

    // Draw video frame to canvas
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);

    // Convert to base64
    const base64Image = canvas.toDataURL('image/jpeg');

    resDiv.innerHTML = "<i class='fas fa-spinner fa-spin'></i> AI is analyzing your look...";

    try {
        const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `X-goog-api-key: ${API_KEY}`
            },
            body: JSON.stringify({
                model: "gpt-4.1-mini",
                input: [
                    {
                        role: "user",
                        content: [
                            {
                                type: "input_text",
                                text: "Look at this person and recommend clothing."
                            },
                            {
                                type: "input_image",
                                image_url: base64Image
                            }
                        ]
                    }
                ]
            })
        });

        const data = await response.json();

        // If the API throws an error (like an invalid key or quota limit)
        if (!response.ok) {
            throw new Error(data.error ? data.error.message : "Unknown API Error");
        }

        resDiv.innerHTML = `<strong>AI Suggestion:</strong> ${data.choices[0].message.content}`;

    } catch (err) {
        console.warn("API Call Failed, falling back to Mock AI.", err);

        // MOCK AI LOGIC - Runs automatically if the API key fails or gets revoked
        const suggestions = [
            "You look great! I recommend the VeBNoR Regular Fit Shirt for a sharp professional look.",
            "Perfect for a casual day! Try the PUMA Printed Crew Neck to match your energy.",
            "That style is elegant! The Banarasi Jacquard Saree would be a stunning choice for you.",
            "Looking sporty! The Adidas Polo Neck would complement your style perfectly."
        ];

        setTimeout(() => {
            resDiv.innerHTML = `
                <em style="color: #e74c3c; font-size: 0.8em; display:block; margin-bottom: 5px;">(Live API offline. Showing Demo mode.)</em>
                <strong>AI Suggestion:</strong> ${suggestions[Math.floor(Math.random() * suggestions.length)]}
            `;
        }, 1500);
    }
}

