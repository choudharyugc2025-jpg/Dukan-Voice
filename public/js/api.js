export async function fetchJson(url, options = {}) {
  try {
    const res = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {})
      },
      ...options
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: res.statusText }));
      throw new Error(err.error || `HTTP ${res.status}`);
    }
    return await res.json();
  } catch (err) {
    console.error(`[API Error] ${url}:`, err);
    throw err;
  }
}

export const api = {
  getHealth: () => fetchJson('/api/health'),
  getConfig: () => fetchJson('/api/config'),
  parseVoice: (text, lang) => fetchJson('/api/voice/parse', {
    method: 'POST',
    body: JSON.stringify({ text, lang })
  }),
  getTransactions: () => fetchJson('/api/transactions'),
  createTransaction: (data) => fetchJson('/api/transactions', {
    method: 'POST',
    body: JSON.stringify(data)
  }),
  getCustomers: () => fetchJson('/api/customers'),
  getCustomerHistory: (id) => fetchJson(`/api/customers/${id}/history`),
  getSummary: () => fetchJson('/api/summary')
};
