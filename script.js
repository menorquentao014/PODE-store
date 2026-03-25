const products = [
  {name: "Pod Ice Mint", price: 50, img: "https://via.placeholder.com/150"},
  {name: "Pod Mango", price: 55, img: "https://via.placeholder.com/150"},
  {name: "Pod Strawberry", price: 60, img: "https://via.placeholder.com/150"},
  {name: "Pod Blueberry", price: 65, img: "https://via.placeholder.com/150"},
  {name: "Pod Grape", price: 50, img: "https://via.placeholder.com/150"},
  {name: "Pod Banana", price: 55, img: "https://via.placeholder.com/150"},
  {name: "Pod Cola", price: 60, img: "https://via.placeholder.com/150"},
  {name: "Pod Energy", price: 70, img: "https://via.placeholder.com/150"},
  {name: "Pod Watermelon", price: 65, img: "https://via.placeholder.com/150"},
  {name: "Pod Pineapple", price: 60, img: "https://via.placeholder.com/150"},
  {name: "Pod Peach", price: 55, img: "https://via.placeholder.com/150"},
  {name: "Pod Chocolate", price: 75, img: "https://via.placeholder.com/150"}
];

let cart = [];

function renderProducts(list) {
  const container = document.getElementById("products");
  container.innerHTML = "";

  list.forEach((p, index) => {
    container.innerHTML += `
      <div class="product">
        <img src="${p.img}">
        <h3>${p.name}</h3>
        <p>R$ ${p.price}</p>
        <button onclick="addToCart(${index})">Adicionar</button>
      </div>
    `;
  });
}

function addToCart(index) {
  cart.push(products[index]);
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const totalElement = document.getElementById("total");

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    cartItems.innerHTML += `<li>${item.name} - R$ ${item.price}</li>`;
    total += item.price;
  });

  totalElement.innerText = total.toFixed(2);
}

function finalizarCompra() {
  let mensagem = "Pedido:%0A";

  cart.forEach(item => {
    mensagem += `${item.name} - R$ ${item.price}%0A`;
  });

  mensagem += `%0ATotal: R$ ${document.getElementById("total").innerText}`;

  const numero = "5514996917417";
  window.open(`https://wa.me/${numero}?text=${mensagem}`);
}

document.getElementById("search").addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(value));
  renderProducts(filtered);
});

renderProducts(products);