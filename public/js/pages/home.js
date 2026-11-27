export function renderHome(container) {
  container.innerHTML = `
    <div class="phero">
      <h2>आज का हिसाब</h2>
      <p>दुकान का खाता सुरक्षित और डिजिटल</p>
    </div>
    <div class="quick-summary">
      <p>आज की कुल बिक्री: <strong>₹0.00</strong></p>
      <p>आज का कुल उधार: <strong>₹0.00</strong></p>
    </div>
  `;
}
