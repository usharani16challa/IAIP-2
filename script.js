// ================= MOBILE MENU =================

function toggleMenu() {

    const navLinks = document.getElementById("navLinks");

    navLinks.classList.toggle("active");

}


// ================= CART =================

let cartCount = 0;

function addToCart(productName) {

    cartCount++;

    document.getElementById("cartCount").textContent = cartCount;

    alert(productName + " added to cart! 🛒");

}


function showCart() {

    if (cartCount === 0) {

        alert("Your cart is empty! 🛍️");

    } else {

        alert(
            "You have " +
            cartCount +
            " item(s) in your cart. 🛒"
        );

    }

}


// ================= LOGIN =================

function openLogin() {

    const modal = document.getElementById("loginModal");

    modal.style.display = "flex";

}


function closeLogin() {

    const modal = document.getElementById("loginModal");

    modal.style.display = "none";

}


function loginUser(event) {

    event.preventDefault();

    alert("Login successful! Welcome to StyleCart 🎉");

    closeLogin();

}


// Close modal when clicking outside

window.onclick = function(event) {

    const modal = document.getElementById("loginModal");

    if (event.target === modal) {

        modal.style.display = "none";

    }

};