
// Shopping cart
let cart = [];

// Add product to cart
function addToCart(productName) {
    cart.push(productName);

    alert(productName + " added to your cart!");

    console.log("Shopping Cart:", cart);
}

// Buy Now button
function buyNow(productName) {
    alert("You selected " + productName + ". Thank you for shopping!");
}

// Select product size
function selectSize() {
    let size = prompt("Select your size: S, M, L, XL");

    if (size) {
        alert("Your selected size is: " + size);
    }
}
