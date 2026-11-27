export function renderInventory(container) {
  container.innerHTML = `
    <div class="page-inventory">
      <h2>इन्वेंट्री व स्टॉक (Stock)</h2>
      <p>सामान की मात्रा और कीमतें</p>
      <div id="inventory-list" class="list-container"></div>
    </div>
  `;
}
