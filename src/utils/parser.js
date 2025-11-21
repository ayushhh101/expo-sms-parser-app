export function extractOTPFromText(text = "") {
  const m = text.match(/\b(\d{4,6})\b/);
  return m ? m[1] : null;
}

export function parseTransactionFromText(text = "") {
  const amountRegex = /(inr|rs|₹)\s?([0-9,.]+)/i;
  const credit = /(credited|received|deposit)/i;
  const debit = /(debited|paid|spent|withdrawn)/i;

  const amt = text.match(amountRegex);
  const amount = amt ? amt[2].replace(/,/g, "") : null;

  const type = credit.test(text)
    ? "credit"
    : debit.test(text)
    ? "debit"
    : "unknown";

  const merchant = text.match(/at\s([A-Za-z0-9 .-]+)/i)?.[1] || null;

  return {
    amount,
    type,
    merchant,
    summary: `${type} ₹${amount || ""} ${merchant || ""}`.trim(),
  };
}
