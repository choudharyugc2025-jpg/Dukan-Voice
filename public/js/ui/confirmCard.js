export function showConfirmCard(data, onConfirm, onCancel) {
  const container = document.getElementById('confirm-card-container');
  if (!container) return;

  container.innerHTML = `
    <div class="confirm-card">
      <h3>लेनदेन की पुष्टि करें</h3>
      <p><strong>प्रकार:</strong> ${data.type}</p>
      <p><strong>राशि:</strong> ₹${data.amount}</p>
      ${data.customer ? `<p><strong>ग्राहक:</strong> ${data.customer}</p>` : ''}
      <div class="confirm-actions">
        <button id="btn-confirm-yes" class="btn btn-primary">सही है</button>
        <button id="btn-confirm-no" class="btn btn-secondary">बदलें</button>
      </div>
    </div>
  `;

  document.getElementById('btn-confirm-yes')?.addEventListener('click', () => {
    container.innerHTML = '';
    onConfirm?.(data);
  });

  document.getElementById('btn-confirm-no')?.addEventListener('click', () => {
    container.innerHTML = '';
    onCancel?.(data);
  });
}
