function promptUser() {
    const userInput = prompt("Please enter your name:");  
    console.log(`Hello, ${userInput}! Welcome to our website.`);
}
promptUser();
// ======================================
// 1. VARIABLES AND SCOPE
// ======================================

const canteenName = "RGUKT Campus Canteen";
const gstRate = 5;
let cartCount = 0;
var labName = "JavaScript Lab";

function exploreScope() {

    let message = "Function Scope";

    if (true) {
        let blockMessage = "Block Scope";
        const blockGST = 5;

        console.log(blockMessage, blockGST);
    }

    function showCanteen() {
        console.log(canteenName, message);
    }

    console.log("var:", labName);
    console.log("let:", cartCount);
    console.log("const:", gstRate);

    showCanteen();

    document.getElementById("scopeOutput").textContent =
        "Global Scope: " + canteenName +
        "\nFunction Scope: " + message +
        "\nBlock Scope: " + "Check Console" +
        "\nLexical Scope: Inner function accesses outer variables.";
}

document.getElementById("scopeBtn")
.addEventListener("click", exploreScope);


// ======================================
// 2. FUNCTIONS
// ======================================

// Function Declaration
function calculateTotal(price, quantity) {
    return price * quantity;
}

// Function Expression
const calculateGST = function(amount) {
    return amount * gstRate / 100;
};

// Arrow Function
const calculateDiscount = (amount) => amount * 0.10;

// Function without parameters and return value
function welcomeMessage() {
    document.getElementById("welcomeOutput").textContent =
        "Welcome to " + canteenName;
}

// Function Declaration Button
document.getElementById("declarationBtn")
.addEventListener("click", function() {
    let result = calculateTotal(100, 2);

    document.getElementById("functionOutput").textContent =
        "Function Declaration Result: ₹" + result;
});

// Function Expression Button
document.getElementById("expressionBtn")
.addEventListener("click", function() {
    let result = calculateGST(500);

    document.getElementById("functionOutput").textContent =
        "GST on ₹500 = ₹" + result;
});

// Arrow Function Button
document.getElementById("arrowBtn")
.addEventListener("click", function() {
    let result = calculateDiscount(500);

    document.getElementById("functionOutput").textContent =
        "10% Discount on ₹500 = ₹" + result;
});

// Anonymous Function
document.getElementById("anonymousBtn")
.addEventListener("click", function() {
    document.getElementById("functionOutput").textContent =
        "Anonymous Function Executed";
});

// IIFE
(function() {
    console.log("Canteen Application Initialized");
})();

document.getElementById("iifeBtn")
.addEventListener("click", function() {
    (function() {
        document.getElementById("functionOutput").textContent =
            "IIFE Executed Immediately";
    })();
});


// ======================================
// 3. JAVASCRIPT EVENTS
// ======================================

// Mouse Events
const mouseBox = document.getElementById("mouseBox");

mouseBox.addEventListener("click", function() {
    document.getElementById("mouseOutput").textContent =
        "Mouse Click Event";
});

mouseBox.addEventListener("dblclick", function() {
    document.getElementById("mouseOutput").textContent =
        "Double Click Event";
});

mouseBox.addEventListener("mouseover", function() {
    mouseBox.classList.add("active");
    document.getElementById("mouseOutput").textContent =
        "Mouse Over Event";
});

mouseBox.addEventListener("mouseout", function() {
    mouseBox.classList.remove("active");
    document.getElementById("mouseOutput").textContent =
        "Mouse Out Event";
});

mouseBox.addEventListener("mousedown", function() {
    document.getElementById("mouseOutput").textContent =
        "Mouse Down Event";
});

mouseBox.addEventListener("mouseup", function() {
    document.getElementById("mouseOutput").textContent =
        "Mouse Up Event";
});

mouseBox.addEventListener("mousemove", function(event) {
    document.getElementById("mouseOutput").textContent =
        "Mouse Position: " + event.offsetX + ", " + event.offsetY;
});


// Keyboard and Input Events
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function() {
    displayFood(
        foodItems.filter(function(item) {
            return item.name.toLowerCase()
                .includes(searchInput.value.toLowerCase());
        })
    );

    document.getElementById("keyboardOutput").textContent =
        "Searching: " + searchInput.value;
});

searchInput.addEventListener("keyup", function(event) {
    console.log("Key Released:", event.key);
});

searchInput.addEventListener("focus", function() {
    searchInput.style.backgroundColor = "#eff8f2";
});

searchInput.addEventListener("blur", function() {
    searchInput.style.backgroundColor = "white";
});

document.addEventListener("keydown", function(event) {
    console.log("Key Pressed:", event.key);
});


// Change Event
document.getElementById("categorySelect")
.addEventListener("change", function() {
    const category = this.value;

    const filteredItems = category === "all"
        ? foodItems
        : foodItems.filter(function(item) {
            return item.category === category;
        });

    displayFood(filteredItems);

    document.getElementById("formOutput").textContent =
        "Selected Category: " + category;
});


// Window and Document Events
document.addEventListener("DOMContentLoaded", function() {
    console.log("HTML Document Loaded");
});

window.addEventListener("load", function() {
    console.log("All Page Resources Loaded");
});

window.addEventListener("resize", function() {
    document.getElementById("pageStatus").textContent =
        "Window resized: " + window.innerWidth;
});

window.addEventListener("scroll", function() {
    if (window.scrollY > 250) {
        document.getElementById("pageStatus").textContent =
            "Page Scrolled";
    }
});


// ======================================
// 4. EVENT TRIGGERS
// ======================================

// Inline Event
function inlineDemo() {
    document.getElementById("triggerOutput").textContent =
        "Inline Event Executed";
}

// DOM Event Property
document.getElementById("propertyBtn").onclick = function() {
    document.getElementById("triggerOutput").textContent =
        "DOM Event Property Executed";
};

// addEventListener
function listenerDemo() {
    document.getElementById("triggerOutput").textContent =
        "Event Listener Active";
}

const listenerButton = document.getElementById("listenerBtn");

listenerButton.addEventListener("click", listenerDemo);

// removeEventListener
document.getElementById("removeListenerBtn")
.addEventListener("click", function() {
    listenerButton.removeEventListener("click", listenerDemo);

    document.getElementById("triggerOutput").textContent =
        "Event Listener Removed";
});

// click() - Automatically click first Add to Cart button
document.getElementById("autoAddBtn")
.addEventListener("click", function() {
    const button = document.querySelector(".add-button");

    if (button) {
        button.click();
        document.getElementById("triggerOutput").textContent =
            "First Food Automatically Added";
    }
});

// dispatchEvent()
const cartEventTarget = document.getElementById("cartItems");

cartEventTarget.addEventListener("cartUpdated", function() {
    document.getElementById("triggerOutput").textContent =
        "Cart Updated Event Received";
});

document.getElementById("dispatchBtn")
.addEventListener("click", function() {
    cartEventTarget.dispatchEvent(new Event("cartUpdated"));
});

// Custom Event
document.addEventListener("orderPlaced", function(event) {
    document.getElementById("triggerOutput").textContent =
        "Custom Event: " + event.detail.status;
});

document.getElementById("customEventBtn")
.addEventListener("click", function() {
    const orderEvent = new CustomEvent("orderPlaced", {
        detail: {
            orderId: 101,
            status: "Success"
        }
    });

    document.dispatchEvent(orderEvent);
});


// ======================================
// 5. POPUP BOXES
// ======================================

// Alert
document.getElementById("alertBtn")
.addEventListener("click", function() {
    alert("Welcome to RGUKT Canteen!");
});

// Confirm
document.getElementById("confirmBtn")
.addEventListener("click", function() {
    let result = confirm("Do you want to confirm?");

    document.getElementById("popupOutput").textContent =
        result ? "Order Confirmed" : "Order Cancelled";
});

// Prompt
document.getElementById("promptBtn")
.addEventListener("click", function() {
    let name = prompt("Enter Your Name");

    document.getElementById("popupOutput").textContent =
        name ? "Welcome " + name : "Name not entered";
});


// ======================================
// 6. FOOD MENU
// ======================================

const foodItems = [
    {
        id: 1,
        name: "Veg Fried Rice",
        price: 80,
        category: "rice",
        emoji: "🍚"
    },
    {
        id: 2,
        name: "Chicken Biryani",
        price: 150,
        category: "rice",
        emoji: "🍛"
    },
    {
        id: 3,
        name: "Masala Dosa",
        price: 60,
        category: "snack",
        emoji: "🥞"
    },
    {
        id: 4,
        name: "Sandwich",
        price: 50,
        category: "snack",
        emoji: "🥪"
    },
    {
        id: 5,
        name: "Fresh Juice",
        price: 40,
        category: "drink",
        emoji: "🥤"
    }
];

let cart = [];


// Display Food Items
function displayFood(items) {
    const menu = document.getElementById("foodMenu");

    menu.innerHTML = "";

    items.forEach(function(item) {
        const card = document.createElement("div");

        card.className = "food-card";

        card.innerHTML = `
            <div class="emoji">${item.emoji}</div>
            <h3>${item.name}</h3>
            <p>Price: ₹${item.price}</p>
            <button class="add-button"
                data-id="${item.id}">
                Add to Cart
            </button>
        `;

        menu.appendChild(card);
    });

    document.querySelectorAll(".add-button")
    .forEach(function(button) {
        button.addEventListener("click", function() {
            addToCart(Number(button.dataset.id), 1);
        });
    });
}


// Add Food to Cart
function addToCart(id, quantity) {
    const selectedItem = foodItems.find(function(item) {
        return item.id === id;
    });

    const existingItem = cart.find(function(item) {
        return item.id === id;
    });

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...selectedItem,
            quantity: quantity
        });
    }

    cartCount = cart.length;

    updateCart();
}


// Increase or Decrease Quantity
function changeQuantity(id, amount) {
    const item = cart.find(function(food) {
        return food.id === id;
    });

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        updateCart();
    }
}


// Remove Item
function removeItem(id) {
    cart = cart.filter(function(item) {
        return item.id !== id;
    });

    cartCount = cart.length;

    updateCart();
}


// Update Shopping Cart
function updateCart() {
    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach(function(item) {
        const row = document.createElement("div");

        row.className = "cart-row";

        row.innerHTML = `
            <div>
                <b>${item.name}</b><br>
                ₹${item.price} × ${item.quantity}
                = ₹${item.price * item.quantity}
            </div>

            <div>
                <button class="minus-btn"
                    data-id="${item.id}">−</button>

                <button class="plus-btn"
                    data-id="${item.id}">+</button>

                <button class="remove-btn"
                    data-id="${item.id}">Remove</button>
            </div>
        `;

        cartItems.appendChild(row);
    });

    document.querySelectorAll(".minus-btn")
    .forEach(function(button) {
        button.addEventListener("click", function() {
            changeQuantity(Number(button.dataset.id), -1);
        });
    });

    document.querySelectorAll(".plus-btn")
    .forEach(function(button) {
        button.addEventListener("click", function() {
            changeQuantity(Number(button.dataset.id), 1);
        });
    });

    document.querySelectorAll(".remove-btn")
    .forEach(function(button) {
        button.addEventListener("click", function() {
            removeItem(Number(button.dataset.id));
        });
    });

    calculateBill();

    cartItems.dispatchEvent(new Event("cartUpdated"));
}


// Calculate Bill
function calculateBill() {
    let subtotal = 0;

    cart.forEach(function(item) {
        subtotal += calculateTotal(item.price, item.quantity);
    });

    const discount = calculateDiscount(subtotal);

    const amountAfterDiscount = subtotal - discount;

    const gst = calculateGST(amountAfterDiscount);

    const finalTotal = amountAfterDiscount + gst;

    document.getElementById("subtotal").textContent =
        "₹" + subtotal.toFixed(2);

    document.getElementById("discount").textContent =
        "₹" + discount.toFixed(2);

    document.getElementById("gst").textContent =
        "₹" + gst.toFixed(2);

    document.getElementById("finalTotal").textContent =
        "₹" + finalTotal.toFixed(2);

    return finalTotal;
}


// ======================================
// 7. PLACE ORDER
// ======================================

document.getElementById("placeOrderBtn")
.addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Please add food items first!");
        return;
    }

    const customerName = prompt("Enter your name:");

    if (!customerName || customerName.trim() === "") {
        alert("Please enter your name.");
        return;
    }

    const finalTotal = calculateBill();

    const answer = confirm(
        "Hello " + customerName +
        ", your bill is ₹" + finalTotal.toFixed(2) +
        ". Confirm your order?"
    );

    if (answer) {

        const orderEvent = new CustomEvent("orderPlaced", {
            detail: {
                orderId: Date.now(),
                status: "Success"
            }
        });

        document.dispatchEvent(orderEvent);

        document.getElementById("orderOutput").textContent =
            "Thank you " + customerName +
            "! Your order is placed successfully.";

        alert("Order Placed Successfully!");

        cart = [];
        cartCount = 0;

        updateCart();

    } else {
        document.getElementById("orderOutput").textContent =
            "Order Cancelled.";
    }
});


// Start the website
displayFood(foodItems);
updateCart();