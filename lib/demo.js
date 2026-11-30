// Sample suits for previewing the design when NEXT_PUBLIC_DEMO=1. Never shown in production.
const t = Date.now()
const mk = (i, name, category, fabric, price, salePrice, tags, colors, inStock = true) => ({
  id: 'demo' + i, slug: 'demo-' + i, name, category, fabric, price, salePrice, tags, colors,
  sizes: ['S', 'M', 'L', 'XL'], images: [], inStock, createdAt: t - i * 1000,
  description: `A graceful ${fabric.toLowerCase()} ${category} suit with soft drape and a refined finish. Sample product for design preview.`,
})
export const DEMO_PRODUCTS = [
  mk(1, 'Maroon Embroidered Lawn', '3-piece', 'Lawn', 6000, 3000, ['new', 'best'], ['Maroon']),
  mk(2, 'Blush Garden Khaddar', '2-piece', 'Khaddar', 4500, 3200, ['new'], ['Pink']),
  mk(3, 'Sky Blue Cotton Set', '2-piece', 'Cotton', 3800, null, ['new'], ['Sky Blue']),
  mk(4, 'Golden Festive Party Wear', '3-piece', 'Chiffon', 9500, 7500, ['best'], ['Gold']),
  mk(5, 'Ivory Chikankari Lawn', '3-piece', 'Lawn', 5200, 4160, ['best'], ['Ivory']),
  mk(6, 'Winter Wool Shawl Suit', '3-piece', 'Wool', 8200, 6560, [], ['Navy Blue']),
  mk(7, 'Mint Printed Lawn', '2-piece', 'Lawn', 3200, null, [], ['Mint'], false),
  mk(8, 'Plum Bridal Formal', '3-piece', 'Organza', 14500, 11600, ['best'], ['Plum']),
]
