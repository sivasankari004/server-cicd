
const books = [
    {
        name: "The Great Gatsby",
        category: "Fiction",
        author: "F. Scott Fitzgerald",
        price: 399,
        image: "https://covers.openlibrary.org/b/id/8432047-L.jpg"
    },
    {
        name: "Atomic Habits",
        category: "Business",
        author: "James Clear",
        price: 499,
        image: "https://covers.openlibrary.org/b/id/12547191-L.jpg"
    },
    {
        name: "The Alchemist",
        category: "Fiction",
        author: "Paulo Coelho",
        price: 299,
        image: "https://covers.openlibrary.org/b/id/8100921-L.jpg"
    },
    {
        name: "Rich Dad Poor Dad",
        category: "Business",
        author: "Robert Kiyosaki",
        price: 349,
        image: "https://covers.openlibrary.org/b/id/11153214-L.jpg"
    },
    {
        name: "A Brief History of Time",
        category: "Science",
        author: "Stephen Hawking",
        price: 450,
        image: "https://covers.openlibrary.org/b/id/240726-L.jpg"
    },
    {
        name: "Pride and Prejudice",
        category: "Romance",
        author: "Jane Austen",
        price: 320,
        image: "https://covers.openlibrary.org/b/id/8091016-L.jpg"
    },
    {
        name: "Think and Grow Rich",
        category: "Business",
        author: "Napoleon Hill",
        price: 399,
        image: "https://covers.openlibrary.org/b/id/12645117-L.jpg"
    },
    {
        name: "The Notebook",
        category: "Romance",
        author: "Nicholas Sparks",
        price: 299,
        image: "https://covers.openlibrary.org/b/id/8225261-L.jpg"
    }
];

let cart = [];

function displayBooks(list = books) {
    const grid = document.getElementById("bookGrid");

    grid.innerHTML = "";

    if (list.length === 0) {
        grid.innerHTML = "<p>No books found. Try another search.</p>";
        return;
    }

    list.forEach((book, index) => {
        const originalIndex = books.indexOf(book);

        grid.innerHTML += `
            <div class="book-card">
                <img src="${book.image}" alt="${book.name}"
                     onerror="this.src='https://placehold.co/300x400?text=Book'">
                <div class="book-info">
                    <small>${book.category}</small>
                    <h3>${book.name}</h3>
                    <p>By ${book.author}</p>
                    <div class="price">₹${book.price}</div>
                    <button class="add-btn" onclick="addToCart(${originalIndex})">
                        Add to Cart +
                    </button>
                </div>
            </div>
        `;
    });
}

function searchBooks() {
    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    const category = document.getElementById("categoryFilter").value;

    const filtered = books.filter(book =>
        (book.name.toLowerCase().includes(search) ||
         book.author.toLowerCase().includes(search)) &&
        (category === "All" || book.category === category)
    );

    displayBooks(filtered);
}

function filterCategory(category) {
    document.getElementById("categoryFilter").value = category;
    document.getElementById("searchInput").value = "";
    displayBooks(books.filter(book => book.category === category));
    document.getElementById("books").scrollIntoView();
}

function addToCart(index) {
    const book = books[index];
    const existing = cart.find(item => item.name === book.name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...book, quantity: 1});
    }

    updateCart();
    alert(book.name + " added to cart!");
}

function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cartTotal");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <p>₹${item.price} × ${item.quantity}</p>
                </div>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });

    cartCount.textContent = count;
    cartTotal.textContent = "Total: ₹" + total;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

function toggleCart() {
    document.getElementById("cartPanel").classList.toggle("active");
    document.getElementById("overlay").classList.toggle("active");
}

function toggleMenu() {
    document.getElementById("navbar").classList.toggle("active");
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Demo checkout! Connect a payment gateway to accept real payments.");
}

document.getElementById("newsletterForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Thank you for subscribing to BookHaven!");
    this.reset();
});

displayBooks();
updateCart();
