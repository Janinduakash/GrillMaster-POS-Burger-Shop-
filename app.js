
// ======================================
// 1. VARIABLES
// ======================================

let products = [
    { id: 1, name: "Classic Burger", category: "Burger", price: 850 },
    { id: 2, name: "Cheese Burger", category: "Burger", price: 1100 },
    { id: 3, name: "French Fries", category: "Fries", price: 450 },
    { id: 4, name: "Coca Cola", category: "Drinks", price: 250 }
];

let customers = [];

let orders = [];

let cart = [];


// ======================================
// 2. NAVIGATION
// ======================================

function showSection(sectionId) {

    let sections = document.querySelectorAll("main section");

    for (let i = 0; i < sections.length; i++) {

        sections[i].classList.remove("active");

    }

    document.getElementById(sectionId).classList.add("active");

}


// ======================================
// 3. PRODUCT MANAGEMENT
// ======================================


// Display Products

function displayProducts() {

    let table = document.getElementById("productTable");

    table.innerHTML = "";

    for (let i = 0; i < products.length; i++) {

        table.innerHTML += `
            <tr>
                <td>${products[i].id}</td>
                <td>${products[i].name}</td>
                <td>${products[i].category}</td>
                <td>Rs. ${products[i].price}</td>

                <td>
                    <button class="edit-btn"
                        onclick="editProduct(${products[i].id})">
                        Edit
                    </button>

                    <button class="delete-btn"
                        onclick="deleteProduct(${products[i].id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    }

    displayPOSProducts();

    updateDashboard();

}


// Add Product

document.getElementById("productForm").addEventListener("submit", function (event) {

    event.preventDefault();

    let id = document.getElementById("productId").value;

    let name = document.getElementById("productName").value;

    let category = document.getElementById("productCategory").value;

    let price = Number(document.getElementById("productPrice").value);

    if (price <= 0) {

        alert("Enter a valid price!");

        return;

    }

    if (id === "") {

        let newProduct = {
            id: Date.now(),
            name: name,
            category: category,
            price: price
        };

        products.push(newProduct);

        alert("Product Added!");

    } else {

        for (let i = 0; i < products.length; i++) {

            if (products[i].id === Number(id)) {

                products[i].name = name;

                products[i].category = category;

                products[i].price = price;

            }

        }

        alert("Product Updated!");

    }

    displayProducts();

    resetProductForm();

});


// Edit Product

function editProduct(id) {

    for (let i = 0; i < products.length; i++) {

        if (products[i].id === id) {

            document.getElementById("productId").value = products[i].id;

            document.getElementById("productName").value = products[i].name;

            document.getElementById("productCategory").value = products[i].category;

            document.getElementById("productPrice").value = products[i].price;

        }

    }

    showSection("products");

}


// Delete Product

function deleteProduct(id) {

    if (confirm("Do you want to delete this product?")) {

        for (let i = 0; i < products.length; i++) {

            if (products[i].id === id) {

                products.splice(i, 1);

                break;

            }

        }

        // Remove deleted product from cart

        for (let i = cart.length - 1; i >= 0; i--) {

            if (cart[i].id === id) {

                cart.splice(i, 1);

            }

        }

        displayProducts();

        displayCart();

    }

}


// Reset Product Form

function resetProductForm() {

    document.getElementById("productForm").reset();

    document.getElementById("productId").value = "";

}


// ======================================
// 4. CUSTOMER MANAGEMENT
// ======================================


// Display Customers

function displayCustomers() {

    let table = document.getElementById("customerTable");

    table.innerHTML = "";

    for (let i = 0; i < customers.length; i++) {

        table.innerHTML += `
            <tr>
                <td>${customers[i].id}</td>
                <td>${customers[i].name}</td>
                <td>${customers[i].phone}</td>

                <td>
                    <button class="edit-btn"
                        onclick="editCustomer(${customers[i].id})">
                        Edit
                    </button>

                    <button class="delete-btn"
                        onclick="deleteCustomer(${customers[i].id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    }

    displayCustomerOptions();

    updateDashboard();

}


// Add Customer

document.getElementById("customerForm").addEventListener("submit", function (event) {

    event.preventDefault();

    let id = document.getElementById("customerId").value;

    let name = document.getElementById("customerName").value;

    let phone = document.getElementById("customerPhone").value;

    if (id === "") {

        let newCustomer = {
            id: Date.now(),
            name: name,
            phone: phone
        };

        customers.push(newCustomer);

        alert("Customer Added!");

    } else {

        for (let i = 0; i < customers.length; i++) {

            if (customers[i].id === Number(id)) {

                customers[i].name = name;

                customers[i].phone = phone;

            }

        }

        alert("Customer Updated!");

    }

    displayCustomers();

    displayOrders();

    resetCustomerForm();

});


// Edit Customer

function editCustomer(id) {

    for (let i = 0; i < customers.length; i++) {

        if (customers[i].id === id) {

            document.getElementById("customerId").value = customers[i].id;

            document.getElementById("customerName").value = customers[i].name;

            document.getElementById("customerPhone").value = customers[i].phone;

        }

    }

    showSection("customers");

}


// Delete Customer

function deleteCustomer(id) {

    if (confirm("Do you want to delete this customer?")) {

        for (let i = 0; i < customers.length; i++) {

            if (customers[i].id === id) {

                customers.splice(i, 1);

                break;

            }

        }

        displayCustomers();

        displayOrders();

    }

}


// Reset Customer Form

function resetCustomerForm() {

    document.getElementById("customerForm").reset();

    document.getElementById("customerId").value = "";

}


// Display Customer Dropdown

function displayCustomerOptions() {

    let select = document.getElementById("customerSelect");

    let selectedValue = select.value;

    select.innerHTML = '<option value="">Walk-in Customer</option>';

    for (let i = 0; i < customers.length; i++) {

        select.innerHTML += `
            <option value="${customers[i].id}">
                ${customers[i].name}
            </option>
        `;

    }

    select.value = selectedValue;

}


// ======================================
// 5. POS SYSTEM
// ======================================


// Display POS Products

function displayPOSProducts() {

    let container = document.getElementById("posProducts");

    container.innerHTML = "";

    for (let i = 0; i < products.length; i++) {

        container.innerHTML += `
            <div class="product-card">

                <h4>${products[i].name}</h4>

                <p>Rs. ${products[i].price}</p>

                <button class="main-btn"
                    onclick="addToCart(${products[i].id})">
                    Add to Cart
                </button>

            </div>
        `;

    }

}


// Add to Cart

function addToCart(id) {

    let selectedProduct = null;

    for (let i = 0; i < products.length; i++) {

        if (products[i].id === id) {

            selectedProduct = products[i];

            break;

        }

    }

    if (selectedProduct === null) {

        return;

    }

    let found = false;

    for (let i = 0; i < cart.length; i++) {

        if (cart[i].id === id) {

            cart[i].quantity++;

            found = true;

            break;

        }

    }

    if (found === false) {

        let newItem = {
            id: selectedProduct.id,
            name: selectedProduct.name,
            price: selectedProduct.price,
            quantity: 1
        };

        cart.push(newItem);

    }

    displayCart();

}


// Display Cart

function displayCart() {

    let container = document.getElementById("cartItems");

    container.innerHTML = "";

    if (cart.length === 0) {

        container.innerHTML = "<p>No items added.</p>";

    }

    for (let i = 0; i < cart.length; i++) {

        container.innerHTML += `
            <div class="cart-item">

                <div>
                    <strong>${cart[i].name}</strong>

                    <p>
                        Rs. ${cart[i].price} x ${cart[i].quantity}
                    </p>
                </div>

                <button onclick="removeFromCart(${cart[i].id})">
                    Remove
                </button>

            </div>
        `;

    }

    calculateTotal();

}


// Calculate Total

function calculateTotal() {

    let total = 0;

    for (let i = 0; i < cart.length; i++) {

        total = total + (cart[i].price * cart[i].quantity);

    }

    document.getElementById("cartTotal").innerHTML =
        "Total: Rs. " + total.toFixed(2);

    return total;

}


// Remove Cart Item

function removeFromCart(id) {

    for (let i = 0; i < cart.length; i++) {

        if (cart[i].id === id) {

            cart.splice(i, 1);

            break;

        }

    }

    displayCart();

}


// Clear Cart

function clearCart() {

    cart = [];

    displayCart();

}


// ======================================
// 6. CHECKOUT
// ======================================

function checkout() {

    if (cart.length === 0) {

        alert("Cart is Empty!");

        return;

    }

    let customerId = document.getElementById("customerSelect").value;

    let customerName = "Walk-in Customer";

    for (let i = 0; i < customers.length; i++) {

        if (customers[i].id === Number(customerId) && customerId !== "") {

            customerName = customers[i].name;

            break;

        }

    }

    let total = calculateTotal();

    // Copy cart items to order

    let orderItems = [];

    for (let i = 0; i < cart.length; i++) {

        let item = {
            name: cart[i].name,
            price: cart[i].price,
            quantity: cart[i].quantity
        };

        orderItems.push(item);

    }

    let newOrder = {

        id: Date.now(),

        customerName: customerName,

        items: orderItems,

        total: total,

        status: "Completed"

    };

    orders.push(newOrder);

    alert(
        "Order Completed!\n" +
        "Customer: " + customerName +
        "\nTotal: Rs. " + total.toFixed(2)
    );

    clearCart();

    document.getElementById("customerSelect").value = "";

    displayOrders();

    updateDashboard();

    showSection("orders");

}


// ======================================
// 7. ORDER MANAGEMENT
// ======================================


// Display Orders

function displayOrders() {

    let table = document.getElementById("orderTable");

    table.innerHTML = "";

    for (let i = 0; i < orders.length; i++) {

        let itemNames = "";

        for (let j = 0; j < orders[i].items.length; j++) {

            itemNames += orders[i].items[j].name +
                " x " + orders[i].items[j].quantity;

            if (j < orders[i].items.length - 1) {

                itemNames += ", ";

            }

        }

        table.innerHTML += `
            <tr>

                <td>${orders[i].id}</td>

                <td>${orders[i].customerName}</td>

                <td>${itemNames}</td>

                <td>Rs. ${orders[i].total.toFixed(2)}</td>

                <td>
                    <select onchange="updateOrderStatus(${orders[i].id}, this.value)">

                        <option value="Completed"
                            ${orders[i].status === "Completed" ? "selected" : ""}>
                            Completed
                        </option>

                        <option value="Pending"
                            ${orders[i].status === "Pending" ? "selected" : ""}>
                            Pending
                        </option>

                        <option value="Cancelled"
                            ${orders[i].status === "Cancelled" ? "selected" : ""}>
                            Cancelled
                        </option>

                    </select>
                </td>

                <td>
                    <button class="delete-btn"
                        onclick="deleteOrder(${orders[i].id})">
                        Delete
                    </button>
                </td>

            </tr>
        `;

    }

}


// Update Order Status

function updateOrderStatus(id, newStatus) {

    for (let i = 0; i < orders.length; i++) {

        if (orders[i].id === id) {

            orders[i].status = newStatus;

            break;

        }

    }

    displayOrders();

    updateDashboard();

}


// Delete Order

function deleteOrder(id) {

    if (confirm("Do you want to delete this order?")) {

        for (let i = 0; i < orders.length; i++) {

            if (orders[i].id === id) {

                orders.splice(i, 1);

                break;

            }

        }

        displayOrders();

        updateDashboard();

    }

}


// ======================================
// 8. DASHBOARD
// ======================================

function updateDashboard() {

    let totalSales = 0;

    for (let i = 0; i < orders.length; i++) {

        if (orders[i].status === "Completed") {

            totalSales = totalSales + orders[i].total;

        }

    }

    document.getElementById("totalSales").innerHTML =
        "Rs. " + totalSales.toFixed(2);

    document.getElementById("totalOrders").innerHTML =
        orders.length;

    document.getElementById("totalProducts").innerHTML =
        products.length;

    document.getElementById("totalCustomers").innerHTML =
        customers.length;

}


// ======================================
// 9. INITIALIZE
// ======================================

function initializeWebsite() {

    displayProducts();

    displayCustomers();

    displayOrders();

    displayCart();

    updateDashboard();

}


// Start Website

initializeWebsite();
