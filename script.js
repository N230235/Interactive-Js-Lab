const canteenName = "Campus Canteen";
const GST_RATE = 0.05;
const DISCOUNT_RATE = 0.10;

let cart = [];
let customerName = "";

const foodItems = [
    { id: 1, name: "Veg Fried Rice", price: 80 },
    { id: 2, name: "Chicken Biryani", price: 195},
    { id: 3, name: "Masala Dosa", price: 60 },
    { id: 4, name: "Egg Puff", price: 25 },
    { id: 5, name: "Fresh Juice", price: 50 },
    { id: 6, name: "Manchurya", price: 90 },
    { id: 7, name: "Cakepiece", price: 40 },
    { id: 8, name: "Softdrink", price: 20 },
    { id: 9, name: "Pani puri", price: 25 },
    { id: 10, name: "Punugulu", price: 30 }

];

const get = id => document.getElementById(id);

function display(id, message) {
    get(id).textContent = message;
    console.log(message);
}

get("scopeBtn").addEventListener("click", function () {
    var foodName = "Veg Fried Rice";
    let quantity = 2;
    const price = 80;

    let blockResult = "";

    if (quantity > 0) {
        const subtotal = price * quantity;
        blockResult = "Block subtotal: ₹" + subtotal;
    }


    function showQuantity() {
        return "Nested function quantity: " + quantity;
    }

    display("scopeResult",
        "Canteen: " + canteenName +
        "\nFood: " + foodName +
        "\nQuantity: " + quantity +
        "\nPrice: ₹" + price +
        "\n" + blockResult +
        "\n" + showQuantity()
    );
});

function calculateSubtotal(price, quantity) {
    return price * quantity;
}

const calculateGST = function (amount) {
    return Math.round(amount * GST_RATE * 100) / 100;
};

const calculateDiscount = amount =>
    Math.round(amount * DISCOUNT_RATE * 100) / 100;


function welcome() {
    display("functionResult", "Welcome to " + canteenName);
}


(function () {
    console.log("Canteen application initialized.");
})();

document.querySelectorAll("[data-function]").forEach(button => {
    button.addEventListener("click", function () {
        switch (button.dataset.function) {
            case "declaration":
                display("functionResult",
                    "Subtotal: ₹" + calculateSubtotal(80, 2));
                break;

            case "expression":
                display("functionResult",
                    "GST on ₹500: ₹" + calculateGST(500));
                break;

            case "arrow":
                display("functionResult",
                    "Discount on ₹500: ₹" + calculateDiscount(500));
                break;

            case "anonymous":
                display("functionResult",
                    "Anonymous event callback executed.");
                break;

            case "iife":
                const result = (function () {
                    return "IIFE executed successfully.";
                })();
                display("functionResult", result);
                break;

            case "welcome":
                welcome();
                break;
        }
    });
});

const mouseBtn = get("mouseBtn");

["click", "dblclick", "mouseover", "mouseout",
 "mousedown", "mouseup", "mousemove"].forEach(type => {
    mouseBtn.addEventListener(type, function () {
        display("eventResult", "Mouse event: " + type);
    });
});

get("keyboardBtn").addEventListener("click", function () {
    get("eventInput").focus();
    display("eventResult", "Type in the input field.");
});

["keydown", "keyup", "input", "change",
 "focus", "blur"].forEach(type => {
    get("eventInput").addEventListener(type, function (event) {
        display("eventResult",
            "Event: " + type +
            "\nValue: " + event.target.value +
            (event.key ? "\nKey: " + event.key : "")
        );
    });
});

get("testForm").addEventListener("submit", function (event) {
    event.preventDefault();
    display("eventResult",
        "Form submitted: " + get("eventInput").value);
});

window.addEventListener("load", function () {
    console.log("Page loaded.");
});

window.addEventListener("resize", function () {
    console.log("Window width:", window.innerWidth);
});

window.addEventListener("scroll", function () {
    console.log("Scroll position:", window.scrollY);
});

function inlineExample() {
    display("triggerResult", "Inline event executed.");
}

get("propertyBtn").onclick = function () {
    display("triggerResult", "DOM property executed.");
};

function namedHandler() {
    display("triggerResult", "Named event listener executed.");
}

get("triggerBtn").addEventListener("click", namedHandler);

let listenerActive = true;

get("removeListenerBtn").addEventListener("click", function () {
    if (listenerActive) {
        get("triggerBtn").removeEventListener("click", namedHandler);
        listenerActive = false;
        this.textContent = "Attach Event Listener";
        display("triggerResult", "Named listener removed.");
    } else {
        get("triggerBtn").addEventListener("click", namedHandler);
        listenerActive = true;
        this.textContent = "Remove Event Listener";
        display("triggerResult", "Named listener attached.");
    }
});


get("triggerBtn").addEventListener("labEvent", function () {
    console.log("Programmatically triggered event.");
});

get("triggerBtn").addEventListener("click", function () {
    this.dispatchEvent(new Event("labEvent"));
});

document.addEventListener("customDemo", function (event) {
    display("triggerResult", event.detail.message);
});

get("customBtn").addEventListener("click", function () {
    document.dispatchEvent(new CustomEvent("customDemo", {
        detail: { message: "Custom event generated successfully." }
    }));
});


get("autoBtn").addEventListener("click", function () {
    get("search").value = "";
    showMenu();
    get("add1").click();
    display("triggerResult", "Food added using click().");
});


get("alertBtn").addEventListener("click", function () {
    alert("Order placed successfully! (Example)");
    display("popupResult", "Alert box displayed.");
});

get("confirmBtn").addEventListener("click", function () {
    let result = confirm("Do you want to confirm the example order?");

    display("popupResult",
        result ? "Example order confirmed." : "Example order cancelled."
    );
});

get("promptBtn").addEventListener("click", function () {
    let name = prompt("Enter your name:");

    if (name && name.trim()) {
        customerName = name.trim();
        get("customer").textContent = "Customer: " + customerName;
        display("popupResult", "Name entered successfully.");
    } else {
        display("popupResult", "Name entry cancelled.");
    }
});
function showMenu() {
    const search = get("search").value.trim().toLowerCase();

    const filtered = foodItems.filter(item =>
        item.name.toLowerCase().includes(search)
    );

    get("foodMenu").innerHTML = filtered.map(item => `
        <div class="food-card">
            <h3>${item.name}</h3>
            <p class="price">₹${item.price}</p>
            <button id="add${item.id}" data-add="${item.id}">
                Add to Cart
            </button>
        </div>
    `).join("") || "<p>No food items found.</p>";
}

get("search").addEventListener("input", showMenu);

get("search").addEventListener("keyup", function (event) {
    console.log("Search key:", event.key);
});


function addToCart(id) {
    const food = foodItems.find(item => item.id === id);
    if (!food) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...food, quantity: 1 });
    }

    updateCart();
}

get("foodMenu").addEventListener("click", function (event) {
    const button = event.target.closest("[data-add]");

    if (button) {
        addToCart(Number(button.dataset.add));
    }
});

get("foodMenu").addEventListener("dblclick", function (event) {
    const card = event.target.closest(".food-card");
    if (card && !event.target.closest("button")) {
        alert(card.querySelector("h3").textContent +
              " - " + card.querySelector(".price").textContent);
    }
});

function changeQuantity(id, change) {
    const item = cart.find(food => food.id === id);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(food => food.id !== id);
    }

    updateCart();
}

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function updateCart() {
    get("cart").dispatchEvent(new Event("cartUpdated"));
}

get("cart").addEventListener("cartUpdated", function () {
    renderCart();
});

function getBill() {
    let subtotal = 0;

    cart.forEach(item => {
        subtotal += calculateSubtotal(item.price, item.quantity);
    });

    let discount = calculateDiscount(subtotal);

    let gst = calculateGST(subtotal - discount);

    let total = subtotal - discount + gst;

    return { subtotal, discount, gst, total };
}
function renderCart() {
    if (cart.length === 0) {
        get("cartItems").innerHTML = "Your cart is empty.";
    } else {
        get("cartItems").innerHTML = cart.map(item => `
            <div class="cart-row">
                <div>
                    <strong>${item.name}</strong>
                    <p>
                        ₹${item.price} × ${item.quantity}
                        = ₹${calculateSubtotal(item.price, item.quantity)}
                    </p>
                </div>

                <div>
                    <button data-action="minus"
                        data-id="${item.id}">−</button>

                    <span>${item.quantity}</span>

                    <button data-action="plus"
                        data-id="${item.id}">+</button>

                    <button class="remove" data-action="remove"
                        data-id="${item.id}">Remove</button>
                </div>
            </div>
        `).join("");
    }

    const bill = getBill();

    get("subtotal").textContent = bill.subtotal.toFixed(2);
    get("discount").textContent = bill.discount.toFixed(2);
    get("gst").textContent = bill.gst.toFixed(2);
    get("total").textContent = bill.total.toFixed(2);

    get("orderBtn").disabled = cart.length === 0;
}

get("cartItems").addEventListener("click", function (event) {
    const button = event.target.closest("[data-action]");
    if (!button) return;

    const id = Number(button.dataset.id);

    if (button.dataset.action === "plus") {
        changeQuantity(id, 1);
    } else if (button.dataset.action === "minus") {
        changeQuantity(id, -1);
    } else {
        removeItem(id);
    }
});


get("orderBtn").addEventListener("click", function () {
    if (cart.length === 0) {
        alert("Please add food to your cart.");
        return;
    }

    let name = prompt("Enter your customer name:", customerName);

    if (!name || !name.trim()) {
        get("orderStatus").textContent = "Order cancelled.";
        return;
    }

    customerName = name.trim();
    const bill = getBill();

    let confirmed = confirm(
        customerName + ", confirm your order?\n" +
        "Final bill: ₹" + bill.total.toFixed(2)
    );

    if (confirmed) {
        // Custom event after order placement
        document.dispatchEvent(new CustomEvent("orderPlaced", {
            detail: {
                name: customerName,
                total: bill.total
            }
        }));

        cart = [];
        updateCart();

        alert("Order placed successfully!");
    } else {
        get("orderStatus").textContent = "Order cancelled.";
    }
});

document.addEventListener("orderPlaced", function (event) {
    get("orderStatus").textContent =
        "Thank you, " + event.detail.name +
        "! Order confirmed. Total: ₹" +
        event.detail.total.toFixed(2);
});

showMenu();
renderCart();