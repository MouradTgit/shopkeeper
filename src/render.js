import { PRODUCTS } from "./products.js";

export function render(state) {
  renderStatus(state);
  renderInventory(state);
  renderLog(state);
  renderReport(state);
  renderOrderPanel(state)
}

function renderStatus(state) {
  const status = document.getElementById("status");
  status.innerHTML = `
    <h2>Status</h2>
    <p><strong>Day:</strong> ${state.day}</p>
    <p><strong>Cash:</strong> $${(state.cashCents / 100).toFixed(2)}</p>
  `;
}

function renderInventory(state) {
  const inventory = document.getElementById("inventory");

  const rows = PRODUCTS.map(p => `
    <div class="row">
      <p>${p.name}: ${state.inventory[p.id]}</p>

      <label>
        ${p.name} Price (¢):
        <input
          class="price-input"
          data-item="${p.id}"
          type="number"
          value="${state.prices[p.id]}"
        >
      </label>
    </div>
  `).join("");

  inventory.innerHTML = `
    <h2>Inventory</h2>
    ${rows}
  `;
}

function renderLog(state) {
  const log = document.getElementById("log");
  log.innerHTML = `
    <h2>Log</h2>
    <ul>
      ${state.log.map(msg => `<li>${msg}</li>`).join("")}
    </ul>
  `;
}

function renderReport(state) {
  const report = document.getElementById("report");

  if (!state.lastReport) {
    report.innerHTML = `<h2>Report</h2><p>No report yet.</p>`;
    return;

    report.innerHTML = `
    <h2>Report</h2>
    <p>Coffee sold: ${state.lastReport.coffeeSold}</p>
    <p>Bagels sold: ${state.lastReport.bagelSold}</p>
    <p>Revenue: $${(state.lastReport.revenue / 100).toFixed(2)}</p>
  `;
  }

  const lines = PRODUCTS.map(p => {
    console.log(state)
    const sold = state.lastReport.soldByItem[p.id] ?? 0;
    return `<p>${p.name} sold: ${sold}</p>`;
  }).join("");

  report.innerHTML = `
    <h2>Report Day ${state.day}</h2>
    ${lines}
    <p>Revenue: $${(state.lastReport.revenue / 100).toFixed(2)}</p>
  `;
}

function renderOrderPanel(state) {
  const select = document.getElementById("order-item");
  console.log(select)
  if (!select) return;

  // Preserve selection between renders
  const previous = select.value;

  select.innerHTML = PRODUCTS.map(p =>
    `<option value="${p.id}">${p.name}</option>`
  ).join("");

  if (previous) select.value = previous;

  const orderBtn = document.getElementById("order-button");
  if (orderBtn) {
    orderBtn.disabled = !!state.orderedToday || !!state.gameOver;
  }
}
