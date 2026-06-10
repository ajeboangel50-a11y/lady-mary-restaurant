let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({ name, price });
    total += price;

    updateCart();
}

function updateCart() {
    let list = document.getElementById("cartList");
    list.innerHTML = "";

    cart.forEach(item => {
        let li = document.createElement("li");
        li.textContent = item.name + " - ₦" + item.price;
        list.appendChild(li);
    });

    document.getElementById("total").innerText = total;
}

function checkout() {
    if (cart.length === 0) {
        alert("Cart is empty!");
    } else {
        alert("Order placed! We will contact you soon 🍽️");
        cart = [];
        total = 0;
        updateCart();
    }
}