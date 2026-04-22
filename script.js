const container = document.getElementById("products");

fetch("http://localhost:3000/products")
  .then(res => res.json())
  .then(data => {

    data.forEach(product => {
      const div = document.createElement("div");
      div.className = "product";

      div.innerHTML = `
        <img src="${product.image}">
        <h4>${product.name}</h4>
        <p>₹${product.price}</p>
      `;

      // CLICK EVENT (IMPORTANT)
      div.onclick = () => {
        window.location.href = `product.html?id=${product.id}`;
      };

      container.appendChild(div);
    });

  })
  .catch(err => console.log(err));