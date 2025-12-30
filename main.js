// ================= MENU =================
const menuDiv = document.getElementById("menu");
if (menuDiv) {
  fetch("/menu")
    .then(res => res.json())
    .then(data => {
      let html = "";
      data.forEach(item => {
        html += `<div>${item.name} - ₹${item.price}</div>`;
      });
      menuDiv.innerHTML = html;
    });
}

// ================= ORDER =================
const orderForm = document.getElementById("orderForm");
if (orderForm) {
  orderForm.addEventListener("submit", function (e) {
    e.preventDefault();

    fetch("/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        item: item.value,
        quantity: quantity.value,
        total: total.value
      })
    })
    .then(res => res.json())
    .then(() => {
      window.location.href = "/payment.html";
    });
  });
}

// ================= PAYMENT =================
const paymentForm = document.getElementById("paymentForm");
if (paymentForm) {
  paymentForm.addEventListener("submit", function (e) {
    e.preventDefault();

    fetch("/payment", { method: "POST" })
      .then(res => res.json())
      .then(() => {
        window.location.href = "/status.html";
      });
  });
}

// ================= STATUS =================
const orderTable = document.getElementById("orderTable");
if (orderTable) {
  fetch("/orders")
    .then(res => res.json())
    .then(data => {
      let rows = "";
      data.forEach(o => {
        rows += `
          <tr>
            <td>${o.id}</td>
            <td>${o.item}</td>
            <td>${o.quantity}</td>
            <td>₹${o.total}</td>
            <td>${o.status}</td>
          </tr>
        `;
      });
      orderTable.innerHTML = rows;
    });
}
