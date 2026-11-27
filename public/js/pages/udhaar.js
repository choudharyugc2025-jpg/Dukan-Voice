export function renderUdhaar(container) {
  container.innerHTML = `
    <div class="page-udhaar">
      <h2>उधार खाता (Khata)</h2>
      <p>ग्राहकों का बाकी और जमा हिसाब</p>
      <div id="customer-balances-list" class="list-container"></div>
    </div>
  `;
}
