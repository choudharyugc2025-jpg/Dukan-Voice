// Deterministic rule-based parser for Hindi, Hinglish, and English
const NUMBER_WORDS = {
  ek: 1, ekk: 1, do: 2, teen: 3, chaar: 4, paanch: 5, chhe: 6, saat: 7, aath: 8, nau: 9, das: 10,
  gyarah: 11, barah: 12, terah: 13, chaudah: 14, pandrah: 15, solah: 16, satrah: 17, atharah: 18, unnees: 19, bees: 20,
  tees: 30, chalis: 40, pachaas: 50, saatth: 60, sattar: 70, assi: 80, nabbe: 90, sau: 100, hazaar: 1000
};

function parse(text = '', lang = 'hi-IN') {
  const normalized = text.toLowerCase().trim();
  let type = 'sale';
  let amount = 0;
  let customer = null;
  let item = null;

  // Determine transaction type
  if (/udhaar|udhar|khata|baaki|baki|credit/i.test(normalized)) {
    type = 'udhaar';
  } else if (/jama|jamaa|diye|diya|chuka|chukaya|payment|paid/i.test(normalized)) {
    type = 'payment';
  } else if (/kharcha|kharch|expense|diesel|kiraya|chai/i.test(normalized)) {
    type = 'expense';
  } else {
    type = 'sale';
  }

  // Extract amount (numeric or word)
  const numMatch = normalized.match(/(\d+(?:\.\d+)?)/);
  if (numMatch) {
    amount = parseFloat(numMatch[1]);
  } else {
    for (const [word, val] of Object.entries(NUMBER_WORDS)) {
      if (new RegExp(`\\b${word}\\b`, 'i').test(normalized)) {
        amount = val;
        break;
      }
    }
  }

  // Extract customer name if udhaar or payment
  if (type === 'udhaar' || type === 'payment') {
    const custMatch = normalized.match(/(?:ke|ko|se|name)?\s*([a-zA-Z\u0900-\u097F]+)\s*(?:ne|ka|ke|ko|ko)?/);
    if (custMatch && custMatch[1] && !['udhaar', 'jama', 'rupaye', 'rs'].includes(custMatch[1])) {
      customer = custMatch[1];
    }
  }

  return {
    raw: text,
    type,
    amount,
    customer,
    item
  };
}

module.exports = {
  parse,
  NUMBER_WORDS
};
