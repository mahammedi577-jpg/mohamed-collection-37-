// =============================
// ELEMENTS
// =============================

const products = document.querySelectorAll(".product");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll(".category");
const cartBtn = document.getElementById("cartBtn");
const cartCount = document.getElementById("cartCount");
const emptyMessage = document.getElementById("emptyMessage");

let activeCategory = "all";
let cart = JSON.parse(localStorage.getItem("mc37_cart")) || [];

// =============================
// PRODUCT DATA
// =============================

const productData = [
    {
        name: "جاكيت رجالي",
        price: 6500,
        category: "men"
    },
    {
        name: "إطلالة نسائية",
        price: 4500,
        category: "women"
    },
    {
        name: "قميص عصري",
        price: 3000,
        category: "men"
    },
    {
        name: "ملابس أطفال",
        price: 2500,
        category: "kids"
    }
];

// =============================
// SEARCH & FILTER
// =============================

function filterProducts() {

    const searchText = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    products.forEach(product => {

        const title = product.dataset.title || "";
        const category = product.dataset.category || "";

        const matchesSearch =
            title.toLowerCase().includes(searchText);

        const matchesCategory =
            activeCategory === "all" ||
            category === activeCategory;

        if (matchesSearch && matchesCategory) {
            product.style.display = "";
            visibleCount++;
        } else {
            product.style.display = "none";
        }

    });

    if (emptyMessage) {
        emptyMessage.hidden = visibleCount !== 0;
    }

}

// =============================
// CATEGORY BUTTONS
// =============================

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        activeCategory = button.dataset.filter;

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        filterProducts();

    });

});

// =============================
// SEARCH
// =============================

searchInput.addEventListener("input", filterProducts);

// =============================
// SHOPPING CART
// =============================

function saveCart() {
    localStorage.setItem("mc37_cart", JSON.stringify(cart));
}

function updateCartCount() {

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = totalItems;

}

// =============================
// ADD TO CART
// =============================

products.forEach((product, index) => {

    const button = product.querySelector(".add-btn");

    button.addEventListener("click", () => {

        const item = productData[index];

        if (!item) return;

        const existingItem = cart.find(
            cartItem => cartItem.name === item.name
        );

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: item.name,
                price: item.price,
                quantity: 1
            });
        }

        saveCart();
        updateCartCount();
        showNotification("تمت إضافة المنتج إلى السلة 🛒");

    });

});

// =============================
// CART DISPLAY
// =============================

function displayCart() {

    if (cart.length === 0) {

        alert("سلة التسوق فارغة!");

        return;

    }

    let cartText = "🛍️ MOHAMED COLLECTION 37\n\n";

    cart.forEach((item, index) => {

        cartText +=
            `${index + 1}. ${item.name}\n` +
            `الكمية: ${item.quantity}\n` +
            `السعر: ${item.price.toLocaleString("ar-DZ")} DA\n` +
            `المجموع: ${(item.price * item.quantity).toLocaleString("ar-DZ")} DA\n\n`;

    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    cartText +=
        `----------------------\n` +
        `المجموع النهائي: ${total.toLocaleString("ar-DZ")} DA\n`;

    const action = prompt(
        cartText +
        "\nاكتب 1 لإرسال الطلب عبر WhatsApp\n" +
        "اكتب 2 لتفريغ السلة\n" +
        "اكتب 3 لإغلاق"
    );

    if (action === "1") {
        sendWhatsAppOrder();
    }

    if (action === "2") {
        cart = [];
        saveCart();
        updateCartCount();
        showNotification("تم تفريغ السلة");
    }

}

// =============================
// WHATSAPP ORDER
// =============================

function sendWhatsAppOrder() {

    const phone = "213XXXXXXXXX";

    let message = "🛍️ طلب جديد من MOHAMED COLLECTION 37\n\n";

    cart.forEach(item => {

        message +=
            `📦 ${item.name}\n` +
            `🔢 الكمية: ${item.quantity}\n` +
            `💰 السعر: ${item.price} DA\n\n`;

    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    message +=
        `💵 المجموع: ${total} DA\n\n` +
        `أريد تأكيد هذا الطلب.`;

    const url =
        "https://wa.me/" +
        phone +
        "?text=" +
        encodeURIComponent(message);

    window.open(url, "_blank");

}

// =============================
// NOTIFICATION
// =============================

function showNotification(message) {

    let notification = document.getElementById("notification");

    if (!notification) {

        notification = document.createElement("div");

        notification.id = "notification";

        document.body.appendChild(notification);

    }

    notification.textContent = message;

    notification.classList.add("show");

    clearTimeout(notification.timer);

    notification.timer = setTimeout(() => {
        notification.classList.remove("show");
    }, 2500);

}

// =============================
// CART BUTTON
// =============================

cartBtn.addEventListener("click", displayCart);

// =============================
// INITIALIZATION
// =============================

updateCartCount();
filterProducts();

