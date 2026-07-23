export function toNum(val) {
  if (val === '' || val === null || val === undefined) return 0;
  const num = Number(val);
  return isNaN(num) ? 0 : num;
}

export function fmtNum(num) {
  const parsed = toNum(num);
  if (!parsed) return '0';
  return Math.round(parsed).toLocaleString('en-IN');
}

export function fmt(num) {
  const parsed = toNum(num);
  if (!parsed) return '₹0';
  return `₹${fmtNum(parsed)}`;
}

export function calc80CTotal(data) {
  if (!data || !data.investments80C || !data.has80CItems) return 0;
  return data.has80CItems.reduce((sum, key) => {
    const amount = toNum(data.investments80C[key]);
    return sum + amount;
  }, 0);
}
