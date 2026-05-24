// ==============================
// AMAZON CLONE FULL JAVASCRIPT
// ==============================

// ------------------------------
// SEARCH FUNCTIONALITY
// ------------------------------
const searchInput = document.querySelector(".search-input");
const searchIcon = document.querySelector(".search-icon");

function performSearch() {
    const searchText = searchInput.value.trim();

    if (searchText === "") {
        alert("Please enter a product to search!");
    } else {
        alert(`Searching for "${searchText}"`);
    }
}

// Search button click
searchIcon.addEventListener("click", performSearch);

// Enter key search
searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        performSearch();
    }
});

// ------------------------------
// CART FUNCTIONALITY
// ------------------------------
const cart = document.querySelector(".nav-cart");

let cartCount = 0;

// Create cart count badge
const cartBadge = document.createElement("span");
cartBadge.style.marginLeft = "5px";
cartBadge.style.fontWeight = "bold";
cartBadge.innerText = `(${cartCount})`;

cart.appendChild(cartBadge);

cart.addEventListener("click", () => {
    alert(`You have ${cartCount} item(s) in your cart.`);
});

// ------------------------------
// PRODUCT BOX FUNCTIONALITY
// ------------------------------
const boxes = document.querySelectorAll(".box");

boxes.forEach((box) => {

    // Hover effect
    box.addEventListener("mouseenter", () => {
        box.style.transform = "scale(1.03)";
        box.style.transition = "0.3s";
        box.style.cursor = "pointer";
    });

    box.addEventListener("mouseleave", () => {
        box.style.transform = "scale(1)";
    });

    // Click event
    box.addEventListener("click", () => {

        const productTitle = box.querySelector("h2").innerText;

        // Add to cart
        cartCount++;
        cartBadge.innerText = `(${cartCount})`;

        alert(`${productTitle} added to cart!`);
    });
});

// ------------------------------
// BACK TO TOP BUTTON
// ------------------------------
const backToTop = document.querySelector(".foot-panel");

backToTop.style.cursor = "pointer";

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// ------------------------------
// NAVBAR BORDER HOVER EFFECT
// ------------------------------
const navItems = document.querySelectorAll(".border");

navItems.forEach((item) => {

    item.addEventListener("mouseenter", () => {
        item.style.border = "1px solid white";
        item.style.cursor = "pointer";
    });

    item.addEventListener("mouseleave", () => {
        item.style.border = "1px solid transparent";
    });
});

// ------------------------------
// FOOTER LINKS FUNCTIONALITY
// ------------------------------
const footerLinks = document.querySelectorAll(".foot-panel2 a");

footerLinks.forEach((link) => {

    link.style.cursor = "pointer";

    link.addEventListener("mouseenter", () => {
        link.style.textDecoration = "underline";
    });

    link.addEventListener("mouseleave", () => {
        link.style.textDecoration = "none";
    });

    link.addEventListener("click", () => {
        alert(`Opening "${link.innerText}"`);
    });
});

// ------------------------------
// HERO MESSAGE LINK
// ------------------------------
const heroLink = document.querySelector(".hero-msg a");

heroLink.style.cursor = "pointer";

heroLink.addEventListener("click", () => {
    alert("Redirecting to Amazon India...");
});

// ------------------------------
// PANEL OPTIONS CLICK
// ------------------------------
const panelOptions = document.querySelectorAll(".panel-ops p");

panelOptions.forEach((option) => {

    option.style.cursor = "pointer";

    option.addEventListener("mouseenter", () => {
        option.style.textDecoration = "underline";
    });

    option.addEventListener("mouseleave", () => {
        option.style.textDecoration = "none";
    });

    option.addEventListener("click", () => {
        alert(`${option.innerText} section opened.`);
    });
});

// ------------------------------
// SIGN IN BUTTON
// ------------------------------
const signIn = document.querySelector(".nav-signin");

signIn.addEventListener("click", () => {
    alert("Redirecting to Sign In page...");
});

// ------------------------------
// RETURNS & ORDERS
// ------------------------------
const returns = document.querySelector(".nav-return");

returns.addEventListener("click", () => {
    alert("Opening Returns & Orders...");
});

// ------------------------------
// ADDRESS SECTION
// ------------------------------
const address = document.querySelector(".nav-address");

address.addEventListener("click", () => {
    alert("Select your delivery location.");
});

// ------------------------------
// AUTO SLIDER EFFECT (Optional)
// ------------------------------
const heroSection = document.querySelector(".hero-section");

const backgrounds = [
    "hero_image.jpg",
    "box1_image.jpg",
    "box2_image.jpg"
];

let currentImage = 0;

setInterval(() => {

    currentImage++;

    if (currentImage >= backgrounds.length) {
        currentImage = 0;
    }

    heroSection.style.backgroundImage =
        `url('${backgrounds[currentImage]}')`;

}, 4000);

// ------------------------------
// PAGE LOADED MESSAGE
// ------------------------------
window.addEventListener("load", () => {
    console.log("Amazon Clone Loaded Successfully!");
});