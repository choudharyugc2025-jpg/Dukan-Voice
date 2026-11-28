// Deterministic Rule-Based Parser for Hindi, Hinglish, and English
// Ported directly from reference/dukaanvoice-prototype.html

const MAP = {
  'आज': 'aaj', 'उधार': 'udhaar', 'वापस': 'wapas', 'खर्च': 'kharcha', 'खर्चा': 'kharcha',
  'खरीद': 'kharida', 'खरीदा': 'kharida', 'माल': 'maal', 'सामान': 'samaan', 'बिक्री': 'sale',
  'सेल': 'sale', 'कितना': 'kitna', 'कितनी': 'kitna', 'कितने': 'kitna', 'बाकी': 'baaki',
  'हफ्ते': 'hafte', 'हफ़्ते': 'hafte', 'रुपये': 'rupaye', 'रुपए': 'rupaye', 'रुपया': 'rupaye',
  'को': 'ko', 'ने': 'ne', 'से': 'se', 'का': 'ka', 'की': 'ki', 'दिया': 'diya', 'दिये': 'diya',
  'दिए': 'diya', 'किया': 'kar', 'कर': 'kar', 'हुई': 'hui', 'हुआ': 'hua', 'है': 'hai',
  'बेचा': 'becha', 'जमा': 'jama', 'बिजली': 'bijli', 'किराया': 'kiraya', 'रमेश': 'ramesh',
  'सुनीता': 'sunita', 'मोहन': 'mohan', 'लाल': 'lal', 'गीता': 'geeta', 'देवी': 'devi',
  'वर्मा': 'verma', 'पांच': 'paanch', 'पाँच': 'paanch', 'दो': 'do', 'तीन': 'teen',
  'चार': 'chaar', 'दस': 'das', 'बीस': 'bees', 'पचास': 'pachas', 'सौ': 'sau',
  'हज़ार': 'hazaar', 'हजार': 'hazaar'
};

const NUM = {
  ek: 1, ekk: 1, do: 2, teen: 3, char: 4, chaar: 4, paanch: 5, panch: 5, chhe: 6, che: 6,
  saat: 7, aath: 8, nau: 9, das: 10, gyarah: 11, barah: 12, terah: 13, chaudah: 14,
  pandrah: 15, solah: 16, satrah: 17, atharah: 18, unnees: 19, bees: 20, tees: 30,
  chalis: 40, chaalis: 40, pachas: 50, pachaas: 50, saath: 60, saatth: 60, sattar: 70,
  assi: 80, nabbe: 90, sau: 100, hazar: 1000, hazaar: 1000, lakh: 100000, laakh: 100000
};

const ITEMS = [
  'aata', 'dal', 'chawal', 'tel', 'cheeni', 'biscuit', 'doodh',
  'namak', 'bijli', 'kiraya', 'salary', 'chai', 'samaan', 'maal'
];

const STOP = new Set([
  'aaj', 'kal', 'maine', 'mene', 'humne', 'usne', 'rupaye', 'samaan',
  'maal', 'ek', 'is', 'us', 'rs', 'rupee', 'rupees'
]);

function cap(s) {
  return s ? s[0].toUpperCase() + s.slice(1) : '';
}

function toks(raw = '') {
  return raw
    .toLowerCase()
    .replace(/[०-९]/g, d => '०१२३४५६७८९'.indexOf(d))
    .replace(/(\d),(\d)/g, '$1$2')
    .replace(/₹|rs\.?/gi, ' ')
    .replace(/[.,!?।]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map(w => MAP[w] || w);
}

function extractAmount(tk = []) {
  const n = tk.find(w => /^\d+(\.\d+)?$/.test(w));
  if (n) return parseFloat(n);

  let tot = 0, cur = 0, hit = false;
  for (const w of tk) {
    const v = NUM[w];
    if (v == null) continue;
    hit = true;
    if (v === 100) {
      cur = (cur || 1) * 100;
    } else if (v === 1000 || v === 100000) {
      tot += (cur || 1) * v;
      cur = 0;
    } else {
      cur += v;
    }
  }
  return hit ? tot + cur : 0;
}

function findCustomer(tk = [], knownNames = []) {
  const names = [...new Set(knownNames.filter(Boolean))];
  let best = 0, res = [];

  for (const n of names) {
    const parts = n.toLowerCase().split(' ').filter(w => w.length > 2 && tk.includes(w));
    const sc = parts.length;
    if (sc > best) {
      best = sc;
      res = [n];
    } else if (sc > 0 && sc === best) {
      res.push(n);
    }
  }
  return res;
}

function parse(raw = '', knownNames = []) {
  const tk = toks(raw);
  const s = ' ' + tk.join(' ') + ' ';
  const has = r => r.test(s);

  // Question detection
  if (has(/ (kitn[aie]|how|total) /) || has(/ baaki hai /)) {
    return {
      kind: 'q',
      raw,
      type: null,
      amount: 0,
      name: null,
      item: null,
      candidates: findCustomer(tk, knownNames),
      source: 'rules'
    };
  }

  // Type classification
  let type = null;
  if (has(/ (wapas|vapas|chuka\w*|jama|lautaya|paid|returned|repaid) /)) {
    type = 'payment';
  } else if (has(/ (udhaar|udhar|credit) /)) {
    type = 'credit';
  } else if (has(/ (maal|kharida|kharidi|kharide|stock|purchase|bought|restock) /)) {
    type = 'stock';
  } else if (has(/ (kharcha|kharch|expense|bill|kiraya|rent|bijli|salary|spent) /)) {
    type = 'expense';
  } else if (has(/ (sale|sales|bikri|bika|bike|becha|bech|sold) /)) {
    type = 'sale';
  }

  if (!type || (type === 'credit' && has(/ kharid/))) {
    return {
      kind: 'unclear',
      raw,
      type: null,
      amount: 0,
      name: null,
      item: null,
      candidates: [],
      source: 'rules'
    };
  }

  const isCustomerType = type === 'credit' || type === 'payment';
  let candidates = isCustomerType ? findCustomer(tk, knownNames) : [];
  let newName = '';

  if (isCustomerType && !candidates.length) {
    const idx = tk.findIndex((w, k) => /^(ko|ne|se)$/.test(tk[k + 1] || '') && !STOP.has(w) && !/^\d/.test(w));
    if (idx >= 0) {
      newName = cap(tk[idx]);
    }
  }

  const assignedName = candidates.length === 1 ? candidates[0] : (newName || null);
  const matchedItem = ITEMS.find(i => tk.includes(i)) || '';

  return {
    kind: 'txn',
    type,
    amount: extractAmount(tk),
    name: assignedName,
    item: cap(matchedItem),
    candidates: candidates.length > 1 ? candidates : [],
    source: 'rules'
  };
}

module.exports = {
  toks,
  extractAmount,
  findCustomer,
  parse,
  MAP,
  NUM,
  ITEMS,
  STOP
};
