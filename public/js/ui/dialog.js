export function openDialog(options = {}) {
  const container = document.getElementById('dialog-container');
  if (!container) return;

  container.innerHTML = `
    <div class="dialog-backdrop">
      <div class="dialog-box">
        <h3>${options.title || 'प्रविष्टि दर्ज करें'}</h3>
        <div class="dialog-body">
          <input type="text" id="dlg-input-title" placeholder="नाम / विवरण" />
          <input type="number" id="dlg-input-amount" placeholder="राशि (₹)" />
        </div>
        <div class="dialog-footer">
          <button id="dlg-btn-cancel">रद्द करें</button>
          <button id="dlg-btn-save">सुरक्षित करें</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('dlg-btn-cancel')?.addEventListener('click', () => {
    container.innerHTML = '';
  });
}
