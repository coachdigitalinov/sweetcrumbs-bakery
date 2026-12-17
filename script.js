// Scroll down to the About section when the button is clicked
document.getElementById("explore-btn").addEventListener("click", function () {
  document.getElementById("about").scrollIntoView();
});

// ----- Order form -----
var orderForm = document.getElementById("order-form");
var nameInput = document.getElementById("customer-name");
var productSelect = document.getElementById("product");
var quantityInput = document.getElementById("quantity");
var totalPrice = document.getElementById("total-price");
var nameError = document.getElementById("name-error");
var quantityError = document.getElementById("quantity-error");
var summaryBox = document.getElementById("order-summary");

function getQuantity() {
  var q = Number(quantityInput.value);
  return Number.isInteger(q) && q >= 1 ? q : 0;
}

function getPrice() {
  return Number(productSelect.options[productSelect.selectedIndex].dataset.price);
}

function updateTotal() {
  var qty = getQuantity();
  totalPrice.textContent = "₹" + getPrice() * qty;
}

productSelect.addEventListener("change", updateTotal);
quantityInput.addEventListener("input", updateTotal);

// Hide the old order summary once the order details are changed,
// so it never shows details that no longer match the form.
function hideOldSummary() {
  summaryBox.hidden = true;
}
productSelect.addEventListener("change", hideOldSummary);
quantityInput.addEventListener("input", hideOldSummary);
nameInput.addEventListener("input", hideOldSummary);

orderForm.addEventListener("submit", function (event) {
  event.preventDefault();
  var valid = true;

  var name = nameInput.value.trim();
  if (name === "") {
    nameError.textContent = "Please enter your name.";
    nameInput.classList.add("invalid");
    valid = false;
  } else {
    nameError.textContent = "";
    nameInput.classList.remove("invalid");
  }

  var qty = getQuantity();
  if (qty < 1) {
    quantityError.textContent = "Quantity must be a whole number of at least 1.";
    quantityInput.classList.add("invalid");
    valid = false;
  } else {
    quantityError.textContent = "";
    quantityInput.classList.remove("invalid");
  }

  if (!valid) {
    summaryBox.hidden = true;
    return;
  }

  var total = getPrice() * qty;
  document.getElementById("confirm-message").textContent =
    "Thank you, " + name + "! Your order is confirmed. 🎉";
  document.getElementById("sum-name").textContent = name;
  document.getElementById("sum-product").textContent = productSelect.value;
  document.getElementById("sum-quantity").textContent = qty;
  document.getElementById("sum-total").textContent = "₹" + total;
  summaryBox.hidden = false;
  summaryBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

updateTotal();

// ----- Contact form (demo only, nothing is sent) -----
(function () {
  var form = document.getElementById("contact-form");
  var confirmBox = document.getElementById("contact-confirmation");

  function check(inputId, errorId, message, isValid) {
    var input = document.getElementById(inputId);
    var error = document.getElementById(errorId);
    if (isValid(input.value.trim())) {
      error.textContent = "";
      input.classList.remove("invalid");
      return true;
    }
    error.textContent = message;
    input.classList.add("invalid");
    return false;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var nameOk = check("contact-name", "contact-name-error", "Please enter your name.", function (v) {
      return v !== "";
    });
    var emailOk = check("contact-email", "contact-email-error", "Please enter a valid email address.", function (v) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    });
    var messageOk = check("contact-message", "contact-message-error", "Please write a message.", function (v) {
      return v !== "";
    });

    if (!(nameOk && emailOk && messageOk)) {
      confirmBox.hidden = true;
      return;
    }

    var name = document.getElementById("contact-name").value.trim();
    document.getElementById("contact-confirm-message").textContent =
      "Thank you, " + name + "! We've noted your message. 💌";
    confirmBox.hidden = false;
    form.reset();
    confirmBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
})();
