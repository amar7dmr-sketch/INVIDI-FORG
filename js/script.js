const parseMoney = (value) => {
  const num = Number(String(value).replace(/[^0-9.]/g, ""));
  return Number.isFinite(num) ? num : 0;
};

const formatMoney = (value) => `$${value.toFixed(2)}`;

const recalcCartTotals = () => {
  const rows = document.querySelectorAll("tbody tr");
  const subtotalEl = document.getElementById("cart-subtotal");
  const totalEl = document.getElementById("cart-total");
  if (!rows.length || !subtotalEl || !totalEl) return;

  let subtotal = 0;

  rows.forEach((row) => {
    const priceEl = row.querySelector(".Price");
    const qtyEl = row.querySelector(".amount");
    const rowTotalEl = row.querySelector(".total");
    if (!priceEl || !qtyEl || !rowTotalEl) return;

    const unitPrice = parseMoney(priceEl.textContent);
    let qty = parseInt(qtyEl.value, 10);
    if (!Number.isFinite(qty) || qty < 1) qty = 1;
    qtyEl.value = qty;

    const rowTotal = unitPrice * qty;
    rowTotalEl.textContent = formatMoney(rowTotal);
    subtotal += rowTotal;
  });

  subtotalEl.textContent = formatMoney(subtotal);
  totalEl.textContent = formatMoney(subtotal);
};

const initCart = () => {
  const rows = document.querySelectorAll("tbody tr");
  if (!rows.length || !document.getElementById("cart-subtotal")) return;

  rows.forEach((row) => {
    const plusBtn = row.querySelector(".plus");
    const minusBtn = row.querySelector(".mins");
    const qtyInput = row.querySelector(".amount");
    const delBtn = row.querySelector(".del");

    if (plusBtn && qtyInput) {
      plusBtn.addEventListener("click", () => {
        qtyInput.value = String((parseInt(qtyInput.value, 10) || 1) + 1);
        recalcCartTotals();
      });
    }

    if (minusBtn && qtyInput) {
      minusBtn.addEventListener("click", () => {
        const current = parseInt(qtyInput.value, 10) || 1;
        qtyInput.value = String(Math.max(1, current - 1));
        recalcCartTotals();
      });
    }

    if (qtyInput) {
      qtyInput.addEventListener("input", () => {
        recalcCartTotals();
      });
      qtyInput.addEventListener("blur", () => {
        recalcCartTotals();
      });
    }

    if (delBtn) {
      delBtn.addEventListener("click", (e) => {
        e.preventDefault();
        row.remove();
        recalcCartTotals();
      });
    }
  });

  recalcCartTotals();
};

initCart();

function valid() {
  const fname = document.getElementById("fname");
  const lname = document.getElementById("lname");
  const email = document.getElementById("email");
  const message = document.getElementById("message");

  if (!fname || !lname || !email || !message) return;

  if (lname.value === "" || fname.value === "") {
    alert("please enter your name");
  }

  if (!email.value.includes("@") || !email.value.includes(".")) {
    alert("email is not correct");
  }

  if (message.value === "") {
    alert("please enter your message");
  }
}

const btn = document.getElementById("btn");
if (btn) {
  btn.addEventListener("click", valid);
}
