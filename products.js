const params = new URLSearchParams(window.location.search);
const id = params.get("id");

let currentProduct;

fetch("http://localhost:3000/products")
  .then(res => res.json())
  .then(data => {

    const product = data.find(p => p.id == id);
    currentProduct = product;

    document.getElementById("product-img").src = product.image;
    document.getElementById("product-name").innerText = product.name;
    document.getElementById("product-price").innerText = "₹" + product.price;
  });

function addToCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push(currentProduct);

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Added to cart!");
}