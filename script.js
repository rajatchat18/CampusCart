
// CampusCart - JavaScript

// Sample products
let products = JSON.parse(localStorage.getItem("campusProducts")) || [
    {
        name: "Engineering Mathematics Book",
        price: 250,
        category: "Books",
        image: "https://placehold.co/300x200?text=Mathematics+Book"
    },
    {
        name: "Scientific Calculator",
        price: 400,
        category: "Electronics",
        image: "https://placehold.co/300x200?text=Calculator"
    },
    {
        name: "College Backpack",
        price: 500,
        category: "Accessories",
        image: "https://placehold.co/300x200?text=Backpack"
    }
];

let favourites = JSON.parse(localStorage.getItem("campusFavourites")) || [];

const productGrid = document.getElementById("productGrid");

// Save products
function saveProducts() {
    localStorage.setItem("campusProducts", JSON.stringify(products));
}

// Display products
function displayProducts(items = products) {
    productGrid.innerHTML = "";

    if (items.length === 0) {
        productGrid.innerHTML = "<p>No products found.</p>";
        return;
    }

    items.forEach((product, index) => {
        productGrid.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
                <p>${product.category}</p>
                <button onclick="addFavourite(${index})">
                    ${favourites.includes(index) ? "❤️ Saved" : "♡ Favourite"}
                </button>
                <button onclick="contactSeller('${product.name.replace(/'/g, "\\'")}')">
                    Contact Seller
                </button>
            </div>
        `;
    });
}

// Search products
function searchProducts() {
    const searchInput = document.getElementById("searchInput");
    const searchText = searchInput.value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchText) ||
        product.category.toLowerCase().includes(searchText)
    );

    displayProducts(filtered);
}

// Filter by category
function filterCategory(category) {
    if (category === "All") {
        displayProducts();
    } else {
        const filtered = products.filter(product =>
            product.category === category
        );
        displayProducts(filtered);
    }
}

// Add to favourites
function addFavourite(index) {
    if (favourites.includes(index)) {
        favourites = favourites.filter(item => item !== index);
    } else {
        favourites.push(index);
    }

    localStorage.setItem("campusFavourites", JSON.stringify(favourites));
    displayProducts();
}

// Add a new product
function addProduct(event) {
    event.preventDefault();

    const name = document.getElementById("productName").value;
    const price = document.getElementById("productPrice").value;
    const category = document.getElementById("productCategory").value;
    const image = document.getElementById("productImage").value;

    const newProduct = {
        name: name,
        price: Number(price),
        category: category,
        image: image || "https://placehold.co/300x200?text=Product"
    };

    products.push(newProduct);
    saveProducts();

    displayProducts();

    document.getElementById("sellForm").reset();

    alert("Product added successfully!");
}

// Demo contact seller
function contactSeller(productName) {
    alert("You selected: " + productName +
          "\nSeller contact feature will be added in the next version.");
}

// Initial display
displayProducts();
