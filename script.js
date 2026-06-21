let products = [
  {
    name: "Organic Olive Oil",
    brand: "Camino de Anibal",
    upc: "123456789001",
    category: "Olive Oil",
    price: 18.99,
    inventory: 42
  },
  {
    name: "Vegan Chocolate Bar",
    brand: "iChoc",
    upc: "123456789002",
    category: "Chocolate",
    price: 4.99,
    inventory: 8
  },
  {
    name: "Fine Alpine Salt",
    brand: "Sel des Alpes",
    upc: "123456789003",
    category: "Salt",
    price: 6.49,
    inventory: 0
  }
];

const productTable = document.getElementById("productTable");
const searchInput = document.getElementById("searchInput");

function getStatus(inventory) {
  if (inventory === 0) return "Out of Stock";
  if (inventory <= 10) return "Low Inventory";
  return "Active";
}

function displayProducts(productList) {
  productTable.innerHTML = "";

  productList.forEach((product, index) => {
    const status = getStatus(product.inventory);
    let statusClass = "status-active";

    if (status === "Low Inventory") statusClass = "status-low";
    if (status === "Out of Stock") statusClass = "status-out";

    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${product.name}</td>
      <td>${product.brand}</td>
      <td>${product.upc}</td>
      <td>${product.category}</td>
      <td>$${product.price.toFixed(2)}</td>
      <td>${product.inventory}</td>
      <td class="${statusClass}">${status}</td>
      <td><button class="delete-btn" onclick="deleteProduct(${index})">Delete</button></td>
    `;

    productTable.appendChild(row);
  });

  updateMetrics();
}

function updateMetrics() {
  document.getElementById("totalProducts").textContent = products.length;
  document.getElementById("activeProducts").textContent = products.filter(p => getStatus(p.inventory) === "Active").length;
  document.getElementById("lowInventory").textContent = products.filter(p => getStatus(p.inventory) === "Low Inventory").length;
  document.getElementById("outOfStock").textContent = products.filter(p => getStatus(p.inventory) === "Out of Stock").length;
}

function addProduct() {
  const name = document.getElementById("productName").value.trim();
  const brand = document.getElementById("brand").value.trim();
  const upc = document.getElementById("upc").value.trim();
  const category = document.getElementById("category").value.trim();
  const price = parseFloat(document.getElementById("price").value);
  const inventory = parseInt(document.getElementById("inventory").value);

  if (!name || !brand || !upc || !category || isNaN(price) || isNaN(inventory)) {
    alert("Please complete all product fields.");
    return;
  }

  products.push({ name, brand, upc, category, price, inventory });

  document.getElementById("productName").value = "";
  document.getElementById("brand").value = "";
  document.getElementById("upc").value = "";
  document.getElementById("category").value = "";
  document.getElementById("price").value = "";
  document.getElementById("inventory").value = "";

  displayProducts(products);
}

function deleteProduct(index) {
  products.splice(index, 1);
  displayProducts(products);
}

searchInput.addEventListener("input", function () {
  const search = this.value.toLowerCase();

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search) ||
    product.brand.toLowerCase().includes(search) ||
    product.upc.toLowerCase().includes(search) ||
    product.category.toLowerCase().includes(search)
  );

  displayProducts(filteredProducts);
});

displayProducts(products);