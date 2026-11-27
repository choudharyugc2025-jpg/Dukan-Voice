export function renderSales(container) {
  container.innerHTML = `
    <div class="page-sales">
      <h2>दैनिक बिक्री (Daily Sales)</h2>
      <p>सभी नकद एवं ऑनलाइन बिक्री रिकॉर्ड</p>
      <div id="sales-list" class="list-container"></div>
    </div>
  `;
}
