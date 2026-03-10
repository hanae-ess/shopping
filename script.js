// Grab all elements
let plus = document.querySelectorAll(".plus");
let minus = document.querySelectorAll(".minus");
let quantity = document.querySelectorAll(".quantity");
let price = document.querySelectorAll(".price");
let deleteBtn = document.querySelectorAll(".delete");
let heart = document.querySelectorAll(".like");
let total = document.querySelector(".total");

// Function to calculate total price
function totalPrice() {
  let sum = 0;
  let currentItems = document.querySelectorAll(".item"); // update in case of deletion
  currentItems.forEach((item) => {
    let qty = item.querySelector(".quantity").innerText;
    let prc = item.querySelector(".price").innerText;
    sum += qty * prc;
  });
  total.innerText = sum;
}

// Initial calculation
totalPrice();

// Event listeners for + / -
plus.forEach((btn, i) => {
  btn.addEventListener("click", () => {
    quantity[i].innerText++;
    totalPrice();
  });
});

minus.forEach((btn, i) => {
  btn.addEventListener("click", () => {
    if (quantity[i].innerText > 0) {
      quantity[i].innerText--;
      totalPrice();
    }
  });
});

// Event listeners for delete
deleteBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.parentElement.remove();
    totalPrice();
  });
});

// Event listeners for heart like
heart.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("active");
  });
});