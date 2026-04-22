const cartContainer = document.getElementById("cart-items");
const totalText = document.getElementById("total");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function loadCart() {
  cartContainer.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price;

    cartContainer.innerHTML += `
      <div class="product">
        <img src="${item.image}">
        <h4>${item.name}</h4>
        <p>₹${item.price}</p>
      </div>
    `;
  });

  totalText.innerText = "Total: ₹" + total;
}

loadCart();

/* PAYMENT */
function payNow() {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const options = {
    key: "YOUR_RAZORPAY_KEY", // replace later
    amount: total * 100,
    currency: "INR",
    name: "ETIHAZ",
    description: "Order Payment",
    handler: function (response) {
      alert("Payment Successful!");
      localStorage.removeItem("cart");
      location.reload();
    }
  };

  const rzp = new Razorpay(options);
  rzp.open();
}