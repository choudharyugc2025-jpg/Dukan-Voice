export function renderExpenses(container) {
  container.innerHTML = `
    <div class="page-expenses">
      <h2>दुकान के खर्चे (Expenses)</h2>
      <p>बिजली, किराया, चाय-नाश्ता आदि</p>
      <div id="expense-list" class="list-container"></div>
    </div>
  `;
}
