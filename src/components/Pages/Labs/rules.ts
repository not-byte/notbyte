// Small deterministic examples. No external API receives the visitor's edits.
function cents(value: string) {
  const match = /^(\d{1,8})(?:[.,](\d{1,2}))?$/.exec(value.trim());
  return match ? Number(match[1]) * 100 + Number((match[2] ?? "").padEnd(2, "0")) : null;
}

export function readOrder(mail: string) {
  const lines = mail.split(/\n/).map(line => line.trim()).filter(Boolean);
  if (!lines.length) return { state: "incomplete" } as const;
  const tracking = /^(?:kiedy dotrze zamówienie|when will order|wann kommt bestellung)\s*#(\d{4})(?: arrive| an)?\??$/i.exec(lines[0]);
  if (tracking && lines.length === 1) {
    const ref = tracking[1];
    if (ref !== "2048" && ref !== "2059") return { state: "unknown" } as const;
    return { state: "tracking", ref, time: ref === "2048" ? "14:00–16:00" : "10:00–12:00" } as const;
  }
  const item = lines[0].replace(/^(?:zamawiam|please send|ich bestelle)\s+/i, "").replace(/\.$/, "");
  const city = lines[1]?.replace(/^(?:dostawa|deliver to|lieferort)\s*[:·]\s*/i, "");
  const code = /^(K-27|B-14)(?:\s*[x×]\s*(\d{1,4}))?$/i.exec(item);
  if (lines.length > 2 || !code || (city && !/^[\p{L}][\p{L} -]{1,39}$/u.test(city))) {
    return { state: "review" } as const;
  }
  if (!city || !Number(code[2])) return { state: "incomplete", city, quantity: Number(code[2]) || 0 } as const;
  return { state: "draft", code: code[1].toUpperCase(), quantity: Number(code[2]), city } as const;
}

export function checkInvoice(number: string, net: string, tax: string, total: string) {
  const id = number.trim().toUpperCase();
  if (!/^FV-\d{4}$/.test(id)) return { state: "number" } as const;
  if (id === "FV-1048") return { state: "duplicate", id } as const;
  const subtotal = cents(net);
  const vat = cents(tax);
  const gross = cents(total);
  if (!subtotal || vat === null || gross === null) return { state: "invalid" } as const;
  const expected = subtotal + vat;
  return gross === expected
    ? { state: "ready", id, total: gross / 100 } as const
    : { state: "mismatch", expected: expected / 100, difference: (gross - expected) / 100 } as const;
}

export function summariseSales(csv: string) {
  const orders = new Map<string, { store: string; amount: number; refund: number }>();
  const stores = new Set<string>();
  let gross = 0, returns = 0, duplicates = 0;
  for (const [i, line] of csv.split("\n").entries()) {
    if (!line.trim()) continue;
    const fields = line.split(";").map(item => item.trim());
    const [branch, key, sale, returned] = fields;
    if (fields.length !== 4 || !/^(Gliwice|Zabrze)$/i.test(branch) || !/^[\w-]{1,16}$/.test(key)) {
      return { state: "invalid", row: i + 1 } as const;
    }
    const amount = cents(sale);
    const refund = cents(returned);
    if (amount === null || refund === null || refund > amount) return { state: "invalid", row: i + 1 } as const;
    const store = branch.toLowerCase();
    const id = key.toUpperCase();
    const seen = orders.get(id);
    if (seen) {
      if (seen.store !== store || seen.amount !== amount || seen.refund !== refund) return { state: "conflict", id } as const;
      duplicates++;
      continue;
    }
    stores.add(store);
    orders.set(id, { store, amount, refund });
    gross += amount;
    returns += refund;
  }
  if (stores.size !== 2) return { state: "missing" } as const;
  return { state: "ready", orders: orders.size, duplicates, gross: gross / 100, returns: returns / 100, net: (gross - returns) / 100 } as const;
}

export function routeLead(company: string, project: string, budget: string) {
  if (company === "existing") return "owner";
  if (!budget.trim()) return "ask";
  const amount = cents(budget);
  if (!amount) return "invalid";
  if (amount < 1_000_000) return "pilot";
  return project === "systems" ? "integrations" : "automation";
}
