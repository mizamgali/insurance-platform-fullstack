export function money(value) {
  return new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' }).format(Number(value || 0));
}

export function date(value) {
  return value ? new Date(value).toLocaleDateString() : '—';
}
