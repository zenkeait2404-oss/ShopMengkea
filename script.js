// ១. ទិន្នន័យទំនិញសរុប ២៨ មុខ
const products = [
    { id: 1, name: "កាសប៊្លូធូស (Wireless Earbuds)", price: 25.00, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400" },
    { id: 2, name: "នាឡិកាឆ្លាតវៃ (Smartwatch)", price: 45.00, image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400" },
    { id: 3, name: "ថ្មជំនួយ (Power Bank)", price: 15.00, image: "https://placehold.co/400x300/e0e0e0/000000?text=Power+Bank" },
    { id: 4, name: "ជើងកាមេរ៉ា និងភ្លើង (Ring Light)", price: 12.00, image: "https://placehold.co/400x300/e0e0e0/000000?text=Ring+Light" },

    { id: 5, name: "អាវយឺតដៃខ្លី (Oversized T-Shirt)", price: 10.00, image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=400" },
    { id: 6, name: "ខោខូវប៊យ (Vintage Jeans)", price: 22.00, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400" },
    { id: 7, name: "ស្បែកជើងប៉ាតា (Sneakers)", price: 35.00, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400" },
    { id: 8, name: "កាបូបស្ពាយ (Crossbody Bag)", price: 18.00, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400" },

    { id: 9, name: "ឡេការពារកម្ដៅថ្ងៃ (Sunscreen)", price: 14.00, image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400" },
    { id: 10, name: "សេរ៉ូមផ្តល់សំណើម (Face Serum)", price: 20.00, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400" },
    { id: 11, name: "ម៉ាសបិទមុខ (Sheet Masks)", price: 8.00, image: "https://images.unsplash.com/photo-1608248597481-496100c8c836?w=400" },
    { id: 12, name: "ក្រែមលាបមាត់ (Matte Lipstick)", price: 10.00, image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400" },

    { id: 13, name: "កែវរក្សាកម្ដៅ (Thermos Flask)", price: 12.50, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400" },
    { id: 14, name: "អំពូលភ្លើង LED (Smart LED)", price: 9.00, image: "https://images.unsplash.com/photo-1565814636199-ae8133055c1c?w=400" },
    { id: 15, name: "ម៉ាស៊ីនបន្សុទ្ធខ្យល់ (Air Purifier)", price: 30.00, image: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=400" },
    { id: 16, name: "កម្រាលពូក (Bed Sheet Set)", price: 25.00, image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400" },

    { id: 17, name: "កាហ្វេទឹកកក (Iced Coffee)", price: 2.50, image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400" },
    { id: 18, name: "តែទឹកដោះគោ (Boba Milk Tea)", price: 3.00, image: "https://images.unsplash.com/photo-1558857563-b371032b4a1b?w=400" },
    { id: 19, name: "ទឹកក្រូចស្រស់ (Orange Juice)", price: 2.00, image: "https://images.unsplash.com/photo-1600271886742-f049cd451b02?w=400" },
    { id: 20, name: "កូកាកូឡា (Coca Cola)", price: 1.00, image: "https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=400" },

    { id: 21, name: "ភីហ្សា (Pizza)", price: 8.50, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400" },
    { id: 22, name: "ប៊ឺហ្គឺ (Hamburger)", price: 3.50, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
    { id: 23, name: "ដំឡូងបំពង (French Fries)", price: 2.00, image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400" },
    { id: 24, name: "នំខេក (Slice Cake)", price: 2.50, image: "https://images.unsplash.com/photo-1578985545062-69928b1ea381?w=400" },

    { id: 25, name: "សៀវភៅសរសេរ (Notebook)", price: 3.50, image: "https://images.unsplash.com/photo-1531346878377-a541e4ab69ce?w=400" },
    { id: 26, name: "ប៊ិចពណ៌ (Color Pens Set)", price: 5.00, image: "https://images.unsplash.com/photo-1527156231393-7023794f363c?w=400" },
    { id: 27, name: "កាតាបស្ពាយ (Backpack)", price: 20.00, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400" },
    { id: 28, name: "សៀវភៅអាន (Novel Book)", price: 12.00, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400" },
    // ៨. ប្រភេទហ្គេម និងសម្ភារៈ Gaming (Gaming Gear) - ថែមថ្មី
    { id: 29, name: "ក្ដារចុច Gaming (Mechanical Keyboard)", price: 65.00, image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=400", category: "tech" },
    { id: 30, name: "កណ្តុរ Gaming (Gaming Mouse)", price: 35.00, image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400", category: "tech" },
    { id: 31, name: "កាស Gaming (Gaming Headset)", price: 45.00, image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400", category: "tech" },
    { id: 32, name: "ប័ណ្ណទិញហ្គេម (Steam Gift Card)", price: 20.00, image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400", category: "gamming" },
];

// ២. កំណត់ Category ស្វ័យប្រវត្តិ
products.forEach(p => {
    if (p.id <= 4) p.category = 'tech';
    else if (p.id <= 8) p.category = 'fashion';
    else if (p.id <= 12) p.category = 'beauty';
    else if (p.id <= 16) p.category = 'home';
    else if (p.id <= 20) p.category = 'drinks';
    else if (p.id <= 24) p.category = 'food';
    else p.category = 'books';
});

let cart = JSON.parse(localStorage.getItem('cart')) || [];

// ៣. បង្ហាញទំនិញ
function renderProducts(items = products) {
    const productList = document.getElementById("product-list");
    if (!productList) return;
    productList.innerHTML = "";

    items.forEach(product => {
        const div = document.createElement("div");
        div.className = "product-card";
        div.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <h3>${product.name}</h3>
            <p>$${product.price.toFixed(2)}</p>
            <button onclick="addToCart(${product.id})">បញ្ចូលកន្ត្រក</button>
        `;
        productList.appendChild(div);
    });
}

// ៤. តម្រងតាមប្រភេទ (Category Filter)
function filterCategory(categoryName) {
    if (categoryName === 'all') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === categoryName);
        renderProducts(filtered);
    }
}

// ៥. ស្វែងរកទំនិញ (Search)
function searchProducts() {
    const searchInput = document.getElementById("search-input").value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(searchInput));
    
    const productList = document.getElementById("product-list");
    if (filtered.length === 0) {
        productList.innerHTML = `<h3 style="grid-column: 1/-1; text-align: center; color: #7f8c8d;">រកមិនឃើញទំនិញនេះទេ 😞</h3>`;
    } else {
        renderProducts(filtered);
    }
}

// ៦. សារលោតបញ្ជាក់ (Toast Notification)
function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerText = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
}

// ៧. បញ្ចូលកន្ត្រក
function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    saveCart();
    showToast(`🛒 បានបញ្ចូល ${product.name} ទៅកន្ត្រក!`);
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
}

function updateCartUI() {
    const countEl = document.getElementById("cart-count");
    if(countEl) countEl.innerText = cart.length;

    const cartItems = document.getElementById("cart-items");
    if(!cartItems) return;
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        const li = document.createElement("li");
        li.innerHTML = `
            <span>${item.name}</span> 
            <span>$${item.price.toFixed(2)} 
            <button onclick="removeFromCart(${index})" style="color:red; border:none; background:none; cursor:pointer; margin-left:10px;">X</button></span>
        `;
        cartItems.appendChild(li);
    });
    
    const totalEl = document.getElementById("total-price");
    if(totalEl) totalEl.innerText = total.toFixed(2);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
}

function clearCart() {
    if(cart.length === 0) return alert("កន្ត្រកទទេ!");
    alert("សូមអរគុណសម្រាប់ការទិញ!");
    cart = [];
    saveCart();
    document.getElementById('cart-modal').style.display = "none";
}

// ៨. បិទ/បើក Dark Mode
function toggleTheme() {
    document.body.classList.toggle("dark-mode");
    const themeBtn = document.getElementById("theme-btn");
    let theme = "light";
    
    if (document.body.classList.contains("dark-mode")) {
        theme = "dark";
        if(themeBtn) themeBtn.innerText = "☀️";
    } else {
        if(themeBtn) themeBtn.innerText = "🌙";
    }
    localStorage.setItem("theme", theme);
}

// ៩. Event ចុចបើក Modal
const cartBtn = document.getElementById("cart-btn");
const closeModal = document.getElementById("close-modal");
if(cartBtn) cartBtn.onclick = () => document.getElementById('cart-modal').style.display = "block";
if(closeModal) closeModal.onclick = () => document.getElementById('cart-modal').style.display = "none";

// ១០. ដំណើរការពេលបើកទំព័រដំបូង
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    const themeBtn = document.getElementById("theme-btn");
    if(themeBtn) themeBtn.innerText = "☀️";
}

// មុខងារបង្ហាញទំនិញដោយចៃដន្យ
function renderProducts(itemsToRender) {
    const productList = document.getElementById("product-list");
    productList.innerHTML = "";
    
    // បង្កើតច្បាប់ចម្លងនៃ Array ដើម្បីកុំឱ្យប៉ះពាល់ទិន្នន័យដើម
    let shuffledItems = [...itemsToRender];
    
    // កូដសម្រាប់ធ្វើឱ្យលំដាប់លំដោយច្របូកច្របល់ (Randomize)
    shuffledItems.sort(() => Math.random() - 0.5);

    if (shuffledItems.length === 0) {
        productList.innerHTML = `<h3 style="grid-column: 1 / -1; text-align: center;">រកមិនឃើញទំនិញទេ 😞</h3>`;
        return;
    }

    shuffledItems.forEach(product => {
        const div = document.createElement("div");
        div.className = "product-card";
        div.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <h3>${product.name}</h3>
            <p>$${product.price.toFixed(2)}</p>
            <button onclick="addToCart(${product.id})">បញ្ចូលកន្ត្រក</button>
        `;
        productList.appendChild(div);
    });
}
updateCartUI();