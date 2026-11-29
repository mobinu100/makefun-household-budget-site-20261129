// Money and percent formatting, used by every page so $1,450 is always $1,450.
export function money(amount) {
  const value = Number(amount) || 0;
  return '$' + value.toLocaleString('en-US', { minimumFractionDigits: value % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });
}
export function money0(amount) {
  return '$' + Math.round(Number(amount) || 0).toLocaleString('en-US');
}
export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}
export function pct1(part, whole) {
  if (!whole) return '0.0';
  return ((part / whole) * 100).toFixed(1);
}
export function esc(value) {
  return String(value).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
}
export function prettyDate(iso) {
  const parts = String(iso).split('-');
  if (parts.length !== 3) return String(iso);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months[Number(parts[1]) - 1] + ' ' + Number(parts[2]);
}

// A short verdict for a budget bar: on track, watch it, or over.
export function barVerdict(spent, planned) {
  if (spent > planned) return { label: 'Over budget', tone: 'bad' };
  if (spent / planned >= 0.9) return { label: 'Almost spent', tone: 'warn' };
  if (spent / planned >= 0.6) return { label: 'On track', tone: 'ok' };
  return { label: 'Plenty left', tone: 'ok' };
}
export function categoryName(categories, id) {
  const found = categories.find((c) => c.id === id);
  return found ? found.name : id;
}
