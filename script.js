function myFunction() {
let verifythis = alert("Hello World");
};
console.log(myfunction);
// 1. VARIABLES
const canteen = "RGUKT Canteen";
let quantity = 2;
var price = 100;

function variables() {
    document.getElementById("output").innerHTML =
        "Canteen Name: " + canteen +
        "<br>Quantity: " + quantity +
        "<br>Price: ₹" + price;
}


// 2. NORMAL FUNCTION
function normalFunction() {
    document.getElementById("output").innerHTML =
        "Welcome to RGUKT Campus Canteen!";
}


// 3. ADD ITEM FUNCTION
let cart = [];

function addItem() {
    let item = document.getElementById("food").value;

    if (item === "") {
        alert("Please select a food item");
        return;
    }

    cart.push(item);

    document.getElementById("output").innerHTML =
        "Added Item: " + item +
        "<br>Total Items: " + cart.length;
}


// 4. PLACE ORDER FUNCTION
function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty");
        return;
    }

    alert("Your order placed successfully!");

    document.getElementById("output").innerHTML =
        "Your Order:<br>" + cart.join("<br>");
}


// 5. CLEAR CART FUNCTION
function clearCart() {
    cart = [];

    document.getElementById("output").innerHTML =
        "Your cart is cleared.";
}
// --------------------------------------------------
// 1. VARIABLES AND SCOPE
// --------------------------------------------------
const canteenName = "RGUKT Campus Canteen";
const gstRate = 5;
let cartCount = 0;
var labName = "Interactive JavaScript Lab";

function exploreScope() {
  let message = "Function scope: this message is inside exploreScope().";

  if (true) {
    let blockMessage = "Block scope: this variable is inside the if block.";
    const blockGST = 5;
    console.log(blockMessage, blockGST);
  }

  function showCanteen() {
    console.log("Lexical scope:", canteenName, message);
  }

  console.log("var:", labName);
  console.log("let cartCount:", cartCount);
  console.log("const GST:", gstRate);
  console.log(message);
  showCanteen();

  document.getElementById("scopeOutput").textContent =
    "Global: " + canteenName +
    "\nvar: " + labName +
    "\nlet cartCount: " + cartCount +
    "\nconst GST: " + gstRate + "%" +
    "\nFunction scope: " + message +
    "\nBlock scope and lexical scope details are also printed in the Console.";
}

document.getElementById("scopeBtn").addEventListener("click", exploreScope);


// --------------------------------------------------
// 2. FUNCTIONS
// --------------------------------------------------
function calculateTotal(price, quantity) {
  return price * quantity;
}

const calculateGST = function(amount) {
  return amount * gstRate / 100;
};

const calculateDiscount = (amount) => amount * 0.10;

function welcomeMessage() {
  document.getElementById("welcomeOutput").textContent =
    "Welcome to " + canteenName + "!";
}

document.getElementById("declarationBtn").addEventListener("click", function() {
  const result = calculateTotal(100, 2);
  document.getElementById("functionOutput").textContent =
    "Function declaration: ₹100 × 2 = ₹" + result;
});

document.getElementById("expressionBtn").addEventListener("click", function() {
  const result = calculateGST(500);
  document.getElementById("functionOutput").textContent =
    "Function expression: GST on ₹500 = ₹" + result.toFixed(2);
});

document.getElementById("arrowBtn").addEventListener("click", function() {
  const result = calculateDiscount(500);
  document.getElementById("functionOutput").textContent =
    "Arrow function: 10% discount on ₹500 = ₹" + result.toFixed(2);
});

document.getElementById("anonymousBtn").addEventListener("click", function() {
  document.getElementById("functionOutput").textContent =
    "Anonymous function: This message runs when the button is clicked.";
});

(function() {
  console.log("IIFE: Canteen application initialized.");
  const status = document.getElementById("pageStatus");
  if (status) status.textContent = "Application initialized successfully.";
})();

document.getElementById("iifeBtn").addEventListener("click", function() {
  (function() {
    document.getElementById("functionOutput").textContent =
      "IIFE: This function executed immediately.";
  })();
});


// --------------------------------------------------
// 3. EVENTS: MOUSE, KEYBOARD, FORM, WINDOW AND DOCUMENT
// --------------------------------------------------
const mouseBox = document.getElementById("mouseBox");

mouseBox.addEventListener("click", function() {
  document.getElementById("mouseOutput").textContent = "Mouse click event detected.";
});

mouseBox.addEventListener("dblclick", function() {
  document.getElementById("mouseOutput").textContent = "Mouse double-click event detected.";
});

mouseBox.addEventListener("mouseover", function() {
  mouseBox.classList.add("active");
  document.getElementById("mouseOutput").textContent = "Mouseover: pointer entered the box.";
});

mouseBox.addEventListener("mouseout", function() {
  mouseBox.classList.remove("active");
  document.getElementById("mouseOutput").textContent = "Mouseout: pointer left the box.";
});

mouseBox.addEventListener("mousedown", function() {
  document.getElementById("mouseOutput").textContent = "Mouse button pressed.";
});

mouseBox.addEventListener("mouseup", function() {
  document.getElementById("mouseOutput").textContent = "Mouse button released.";
});

mouseBox.addEventListener("mousemove", function(event) {
  document.getElementById("mouseOutput").textContent =
    "Mouse position in box: X " + event.offsetX + ", Y " + event.offsetY;
});

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function() {
  document.getElementById("keyboardOutput").textContent =
    "Input event: Searching for " + searchInput.value;
});

searchInput.addEventListener("focus", function() {
  searchInput.style.backgroundColor = "#eff8f2";
});

searchInput.addEventListener("blur", function() {
  searchInput.style.backgroundColor = "white";
});

searchInput.addEventListener("keyup", function(event) {
  document.getElementById("keyboardOutput").textContent +=
    " | Key released: " + event.key;
});

document.addEventListener("keydown", function(event) {
  console.log("Keydown event:", event.key);
});

document.getElementById("categorySelect").addEventListener("change", function() {
  document.getElementById("formOutput").textContent =
    "Change event: Selected category is " + this.value;
});

document.addEventListener("DOMContentLoaded", function() {
  console.log("DOMContentLoaded: HTML is ready.");
});

window.addEventListener("load", function() {
  console.log("Load event: Page resources loaded.");
});

window.addEventListener("resize", function() {
  document.getElementById("pageStatus").textContent =
    "Window resized. Width: " + window.innerWidth + "px";
});

window.addEventListener("scroll", function() {
  if (window.scrollY > 250) {
    document.getElementById("pageStatus").textContent = "You have scrolled down the page.";
  }
});


// --------------------------------------------------
// 4. EVENT HANDLING AND PROGRAMMATIC EVENT TRIGGERS
// --------------------------------------------------
function propertyDemo() {
  document.getElementById("triggerOutput").textContent =
    "DOM event property: onclick handler executed.";
}

document.getElementById("propertyBtn").onclick = propertyDemo;

function listenerDemo() {
  document.getElementById("triggerOutput").textContent =
    "addEventListener(): listener is active.";
}

const listenerButton = document.getElementById("listenerBtn");
listenerButton.addEventListener("click", listenerDemo);

document.getElementById("removeListenerBtn").addEventListener("click", function() {
  listenerButton.removeEventListener("click", listenerDemo);
  document.getElementById("triggerOutput").textContent =
    "The click listener has been removed. Click the addEventListener Demo button to test.";
});

document.getElementById("autoAddBtn").addEventListener("click", function() {
  const firstAddButton = document.querySelector(".add-button");
  if (firstAddButton) {
    firstAddButton.click();
    document.getElementById("triggerOutput").textContent =
      "click(): first food item was automatically added to the cart.";
  }
});

const cartEventTarget = document.getElementById("cartItems");

cartEventTarget.addEventListener("cartUpdated", function() {
  document.getElementById("triggerOutput").textContent =
    "dispatchEvent(): custom cartUpdated event received.";
});

document.getElementById("dispatchBtn").addEventListener("click", function() {
  cartEventTarget.dispatchEvent(new Event("cartUpdated"));
});

document.addEventListener("orderPlaced", function(event) {
  document.getElementById("triggerOutput").textContent =
    "Custom event received: Order #" + event.detail.orderId +
    " status: " + event.detail.status;
});

document.getElementById("customEventBtn").addEventListener("click", function() {
  const orderEvent = new CustomEvent("orderPlaced", {
    detail: { orderId: 101, status: "Success" }
  });
  document.dispatchEvent(orderEvent);
});

function inlineDemo() {
  document.getElementById("triggerOutput").textContent =
    "Inline event handling: onclick attribute called this function.";
}


// --------------------------------------------------
// 5. POPUP BOXES
// --------------------------------------------------
document.getElementById("alertBtn").addEventListener("click", function() {
  alert("Welcome to RGUKT Campus Canteen!");
});

document.getElementById("confirmBtn").addEventListener("click", function() {
  const answer = confirm("Do you want to place a sample order?");
  document.getElementById("popupOutput").textContent =
    answer ? "You selected OK: order confirmed." : "You selected Cancel: order cancelled.";
});

document.getElementById("promptBtn").addEventListener("click", function() {
  const customerName = prompt("Please enter your name:");
  document.getElementById("popupOutput").textContent =
    customerName ? "Hello, " + customerName + "!" : "Name entry cancelled.";
});


// --------------------------------------------------
// 6. FOOD MENU AND SHOPPING CART
// --------------------------------------------------
const foodItems = [
  { id: 1, name: "Veg Fried Rice", price: 80, category: "rice", emoji: "🍚" },
  { id: 2, name: "Chicken Biryani", price: 150, category: "rice", emoji: "🍛" },
  { id: 3, name: "Masala Dosa", price: 60, category: "snack", emoji: "🥞" },
  { id: 4, name: "Sandwich", price: 50, category: "snack", emoji: "🥪" },
  { id: 5, name: "Fresh Juice", price: 40, category: "drink", emoji: "🥤" }
];

let cart = [];

function displayFood(items) {
  const menu = document.getElementById("foodMenu");
  menu.innerHTML = "";

  items.forEach(function(item) {
    const card = document.createElement("div");
    card.className = "food-card";
    card.innerHTML =
      '<div class="emoji">' + item.emoji + '</div>' +
      '<h3>' + item.name + '</h3>' +
      '<p>Price: ₹' + item.price + '</p>' +
      '<button class="add-button" data-id="' + item.id + '">Add to Cart</button>';
    menu.appendChild(card);
  });

  document.querySelectorAll(".add-button").forEach(function(button) {
    button.addEventListener("click", function() {
      addToCart(Number(button.dataset.id), 1);
    });
  });
}

function addToCart(itemId, quantity) {
  const selectedItem = foodItems.find(function(item) {
    return item.id === itemId;
  });

  if (!selectedItem) return;

  const existingItem = cart.find(function(item) {
    return item.id === itemId;
  });

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: selectedItem.id,
      name: selectedItem.name,
      price: selectedItem.price,
      quantity: quantity
    });
  }

  cartCount = cart.length;
  updateCart();
}

function changeQuantity(itemId, amount) {
  const cartItem = cart.find(function(item) {
    return item.id === itemId;
  });

  if (!cartItem) return;

  cartItem.quantity += amount;

  if (cartItem.quantity <= 0) {
    removeItem(itemId);
  } else {
    updateCart();
  }
}

function removeItem(itemId) {
  cart = cart.filter(function(item) {
    return item.id !== itemId;
  });

  cartCount = cart.length;
  updateCart();
}

function updateCart() {
  const cartContainer = document.getElementById("cartItems");
  cartContainer.innerHTML = "";

  if (cart.length === 0) {
    cartContainer.innerHTML = "<p>Your cart is empty.</p>";
  }

  cart.forEach(function(item) {
    const row = document.createElement("div");
    row.className = "cart-row";

    row.innerHTML =
      '<div><b>' + item.name + '</b><br>₹' + item.price +
      ' × ' + item.quantity + ' = ₹' + (item.price * item.quantity) + '</div>' +
      '<div>' +
      '<button class="minus-btn" data-id="' + item.id + '">−</button>' +
      '<button class="plus-btn" data-id="' + item.id + '">+</button>' +
      '<button class="remove-btn" data-id="' + item.id + '">Remove</button>' +
      '</div>';

    cartContainer.appendChild(row);
  });

  document.querySelectorAll(".minus-btn").forEach(function(button) {
    button.addEventListener("click", function() {
      changeQuantity(Number(button.dataset.id), -1);
    });
  });

  document.querySelectorAll(".plus-btn").forEach(function(button) {
    button.addEventListener("click", function() {
      changeQuantity(Number(button.dataset.id), 1);
    });
  });

  document.querySelectorAll(".remove-btn").forEach(function(button) {
    button.addEventListener("click", function() {
      removeItem(Number(button.dataset.id));
    });
  });

  calculateBill();
  cartContainer.dispatchEvent(new Event("cartUpdated"));
}

function calculateBill() {
  let subtotal = 0;

  cart.forEach(function(item) {
    subtotal += calculateTotal(item.price, item.quantity);
  });

  const discount = calculateDiscount(subtotal);
  const amountAfterDiscount = subtotal - discount;
  const gst = calculateGST(amountAfterDiscount);
  const finalTotal = amountAfterDiscount + gst;

  document.getElementById("subtotal").textContent = "₹" + subtotal.toFixed(2);
  document.getElementById("discount").textContent = "₹" + discount.toFixed(2);
  document.getElementById("gst").textContent = "₹" + gst.toFixed(2);
  document.getElementById("finalTotal").textContent = "₹" + finalTotal.toFixed(2);

  return finalTotal;
}


// --------------------------------------------------
// FOOD SEARCH AND CATEGORY FILTER
// --------------------------------------------------
searchInput.addEventListener("input", function() {
  const searchText = searchInput.value.toLowerCase();

  const filteredItems = foodItems.filter(function(item) {
    return item.name.toLowerCase().includes(searchText);
  });

  displayFood(filteredItems);
});

document.getElementById("categorySelect").addEventListener("change", function() {
  const category = this.value;

  const filteredItems = category === "all"
    ? foodItems
    : foodItems.filter(function(item) {
        return item.category === category;
      });

  displayFood(filteredItems);
});


// --------------------------------------------------
// PLACE ORDER
// --------------------------------------------------
document.getElementById("placeOrderBtn").addEventListener("click", function() {
  if (cart.length === 0) {
    alert("Your cart is empty. Please add food items first.");
    return;
  }

  const customerName = prompt("Enter your name:");

  if (!customerName || customerName.trim() === "") {
    alert("Please enter your name to continue.");
    return;
  }

  const finalTotal = calculateBill();

  const confirmed = confirm(
    "Hello " + customerName + ", your total bill is ₹" +
    finalTotal.toFixed(2) + ". Do you want to confirm this order?"
  );

  if (confirmed) {
    const orderEvent = new CustomEvent("orderPlaced", {
      detail: { orderId: Date.now(), status: "Success" }
    });

    document.dispatchEvent(orderEvent);

    document.getElementById("orderOutput").textContent =
      "Thank you, " + customerName + "! Your order has been placed successfully.";

    alert("Order placed successfully! Thank you, " + customerName + ".");

    cart = [];
    cartCount = 0;
    updateCart();

  } else {
    document.getElementById("orderOutput").textContent =
      "Order was not placed. You can continue editing your cart.";
  }
});


// --------------------------------------------------
// INITIALIZE WEBSITE
// --------------------------------------------------
displayFood(foodItems);
updateCart();