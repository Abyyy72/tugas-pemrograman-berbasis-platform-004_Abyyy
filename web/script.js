const API_URL = "http://localhost:3000/api/products";

const form = document.getElementById("product-form");
const idInput = document.getElementById("product-id");
const nameInput = document.getElementById("name");
const priceInput = document.getElementById("price");
const stockInput = document.getElementById("stock");
const list = document.getElementById("product-list");
const message = document.getElementById("message");
const cancelButton = document.getElementById("cancel");

const formatRupiah = value => new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0
}).format(value);

async function loadProducts() {
  try {
    const response = await fetch(API_URL);
    const result = await response.json();
    renderProducts(result.data);
  } catch {
    message.textContent = "Gagal terhubung ke API. Pastikan backend berjalan.";
  }
}

function renderProducts(products) {
  list.innerHTML = products.map(product => `
    <div class="card">
      <div>
        <strong>${product.name}</strong>
        <div>${formatRupiah(product.price)} · Stok: ${product.stock}</div>
      </div>
      <div class="actions">
        <button onclick="editProduct(${product.id})">Edit</button>
        <button onclick="deleteProduct(${product.id})">Hapus</button>
      </div>
    </div>
  `).join("");
}

form.addEventListener("submit", async event => {
  event.preventDefault();

  const id = idInput.value;
  const payload = {
    name: nameInput.value.trim(),
    price: Number(priceInput.value),
    stock: Number(stockInput.value)
  };

  const response = await fetch(id ? `${API_URL}/${id}` : API_URL, {
    method: id ? "PUT" : "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  const result = await response.json();
  message.textContent = result.message || "Data berhasil disimpan.";
  resetForm();
  loadProducts();
});

async function editProduct(id) {
  const response = await fetch(`${API_URL}/${id}`);
  const result = await response.json();
  const product = result.data;

  idInput.value = product.id;
  nameInput.value = product.name;
  priceInput.value = product.price;
  stockInput.value = product.stock;
  cancelButton.hidden = false;
}

async function deleteProduct(id) {
  if (!confirm("Hapus produk ini?")) return;
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  loadProducts();
}

function resetForm() {
  form.reset();
  idInput.value = "";
  cancelButton.hidden = true;
}

cancelButton.addEventListener("click", resetForm);

loadProducts();
