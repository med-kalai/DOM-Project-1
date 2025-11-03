function updateTotal() {
  let items = document.querySelectorAll(".cart-item");
  let total = 0;

  items.forEach((item) => {
    let price = parseFloat(item.querySelector(".price").textContent);
    let quantity = parseInt(item.querySelector(".quantity").textContent);
    total += price * quantity;
  });

  document.getElementById("total-price").textContent = total;
}

// Plus
document.querySelectorAll(".btn-plus").forEach((btn) => {
  btn.addEventListener("click", function () {
    let qty = this.previousElementSibling;
    qty.textContent = parseInt(qty.textContent) + 1;
    updateTotal();
  });
});

// Minus
document.querySelectorAll(".btn-minus").forEach((btn) => {
  btn.addEventListener("click", function () {
    let qty = this.nextElementSibling;
    if (parseInt(qty.textContent) > 1) {
      qty.textContent = parseInt(qty.textContent) - 1;
      updateTotal();
    }
  });
});

// Delete
document.querySelectorAll(".btn-delete").forEach((btn) => {
  btn.addEventListener("click", function () {
    this.parentElement.remove();
    updateTotal();
  });
});

// Like
document.querySelectorAll(".like-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    this.classList.toggle("liked");
  });
});

// Init
updateTotal();
