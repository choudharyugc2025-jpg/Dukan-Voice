export function renderWeekBars(containerId, seriesData = []) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = `<div class="chart-week-bars">7-दिन बिक्री चार्ट</div>`;
}

export function renderBreakdown(containerId, breakdownData = {}) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = `<div class="chart-breakdown">लेनदेन विभाजन</div>`;
}
