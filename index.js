<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Inventory Management</title>
  <style>
    body { font-family: Arial; padding: 20px; }
    table { border-collapse: collapse; width: 100%; margin-top: 20px; }
    th, td { border: 1px solid #ccc; padding: 8px; }
    input { margin-right: 10px; }
    button { cursor: pointer; }
  </style>
</head>
<body>

<h1>Inventory Management System</h1>

<input id="name" placeholder="Item name" />
<input id="qty" type="number" placeholder="Quantity" />
<button onclick="addItem()">Add Item</button>

<table>
  <thead>
    <tr>
      <th>ID</th>
      <th>Name</th>
      <th>Qty</th>
      <th>Actions</th>
    </tr>
  </thead>
  <tbody id="inventory"></tbody>
</table>

<script>
const API_URL = ""; // Railway URL goes here later

async function loadInventory() {
  const res = await fetch(API_URL + "/inventory");
  const data = await res.json();
  const tbody = document.getElementById("inventory");
  tbody.innerHTML = "";

  data.forEach(item => {
    tbody.innerHTML += `
      <tr>
        <td>${item.id}</td>
        <td>${item.name}</td>
        <td>${item.quantity}</td>
        <td>
          <button onclick="deleteItem(${item.id})">Delete</button>
        </td>
      </tr>`;
  });
}

async function addItem() {
  const name = document.getElementById("name").value;
  const quantity = document.getElementById("qty").value;

  await fetch(API_URL + "/inventory", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, quantity })
  });

  loadInventory();
}

async function deleteItem(id) {
  await fetch(API_URL + "/inventory/" + id, { method: "DELETE" });
  loadInventory();
}

loadInventory();
</script>

</body>
</html>
app.use(express.static("public"));
