export const rs = (n) => 'Rs ' + Number(n || 0).toLocaleString('en-PK')

export function priceInfo(p, now = Date.now()) {
  const on = !!(p.salePrice && p.salePrice < p.price && (!p.saleEndsAt || p.saleEndsAt > now))
  return {
    on,
    now: on ? p.salePrice : p.price,
    off: on ? Math.round((1 - p.salePrice / p.price) * 100) : 0,
  }
}

export const categoryLabel = (c) =>
  String(c || '').replace(/(^|[-\s])(\w)/g, (m, a, b) => a + b.toUpperCase()) + ' Suits'

export const slugify = (s) =>
  String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60)

export const deliveryFor = (subtotal, s) =>
  subtotal <= 0 ? 0 : subtotal >= Number(s.freeAbove) ? 0 : Number(s.deliveryCharge)
