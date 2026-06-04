// បញ្ជីទិន្នន័យទំនិញ (Products Data)
const products = [
    { id: 1, name: "កែវទឹកកម្តៅ", price: 12.50, image: "https://via.placeholder.com/150?text=Cup" },
    { id: 2, name: "សៀវភៅសរសេរ", price: 3.00, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDF8igV39XNIx-NZnDWuMYjZvunthG1ErgpA&s" },
    { id: 3, name: "កាតាបស្ពាយ", price: 25.00, image: "https://via.placeholder.com/150?text=Bag" },
    { id: 4, name: "កាសស្ដាប់ត្រចៀក", price: 15.00, image: "https://via.placeholder.com/150?text=Earphone" },
    { id: 5, name: "Macha Strawberry", price: 5.00, image: "https://via.placeholder.com/150?text= macha" },
    { id: 6, name: "បារី", price: 3.00, image: "https://via.placeholder.com/150?text=smoke" },
];

// កន្ត្រកទំនិញទទេ។ វានឹងកើនឡើងពេលយើងចុចទិញ។
let cart = [];

// មុខងារសម្រាប់បង្ហាញទំនិញនៅលើវិបសាយ
function renderProducts() {
    const productList = document.getElementById("product-list");
    productList.innerHTML = "";

    products.forEach(product => {
        const productDiv = document.createElement("div");
        productDiv.classList.add("product-card");
        
        productDiv.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>$${product.price.toFixed(2)}</p>
            <button onclick="addToCart(${product.id})">បន្ថែមចូលកន្ត្រក</button>
        `;
        
        productList.appendChild(productDiv);
    });
}

// មុខងារសម្រាប់បន្ថែមទំនិញចូលកន្ត្រក
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    updateCart();
}

// មុខងារសម្រាប់ធ្វើបច្ចុប្បន្នភាពកន្ត្រក និងគណនាទឹកប្រាក់សរុប
function updateCart() {
    // អាប់ដេតចំនួនទំនិញលើក្បាលវិបសាយ
    document.getElementById("cart-count").innerText = cart.length;

    // បង្ហាញបញ្ជីទំនិញក្នុងកន្ត្រក
    const cartItems = document.getElementById("cart-items");
    cartItems.innerHTML = "";
    
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        const li = document.createElement("li");
        li.innerHTML = `<span>${item.name}</span> <span>$${item.price.toFixed(2)}</span>`;
        cartItems.appendChild(li);
    });

    // បង្ហាញទឹកប្រាក់សរុប
    document.getElementById("total-price").innerText = total.toFixed(2);
}

// ហៅមុខងារ renderProducts ដើម្បីបង្ហាញទំនិញពេលបើកវិបសាយដំបូង
renderProducts();