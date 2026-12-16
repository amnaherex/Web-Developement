const quantityDisplay = document.getElementById("quantity");

const decreaseButton = document.getElementById("decrease");

const increaseButton = document.getElementById("increase");

const message = document.getElementById("stepper-message");

let quantity = 1;

function updateQuantity() {
  quantityDisplay.textContent = quantity;

  decreaseButton.disabled = quantity === 1;

  if (quantity === 1) {
    message.textContent = "Minimum quantity is 1.";
  } else {
    message.textContent = `Current quantity: ${quantity}`;
  }
}

decreaseButton.addEventListener("click", function () {
  if (quantity > 1) {
    quantity--;
    updateQuantity();
  }
});

increaseButton.addEventListener("click", function () {
  quantity++;
  updateQuantity();
});

updateQuantity();
