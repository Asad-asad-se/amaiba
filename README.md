# Amaiba Collection

An online store for a women's suits brand in Punjab and Islamabad. Built for a real client.

**Live:** https://amaiba.vercel.app

![Amaiba Collection home page](docs/home.jpg)

**Next.js · React · Tailwind CSS · Firebase · Cloudinary · Vercel**

---

## What customers get

- Shop with filters by style and price, sale items, and sorting
- Product pages with sizes, colours, fabric details and a size guide
- Cart and checkout with **cash on delivery**, or optional advance payment
- One-tap **order on WhatsApp**
- **English and Urdu**, with Urdu set in Nastaliq
- Pages for shipping, returns, exchange, FAQ and policies

## What the owner gets

- Admin panel to add and edit suits, with image upload
- Orders list with status updates
- Sales overview
- Store settings, without touching code

## How it's built

- **Next.js App Router.** Customer pages and the admin panel live in separate route groups.
- **Firestore security rules.** Anyone can read products. Only the owner's login can change them. Customers can only *create* orders, and each order is checked for size and shape before it is saved.
- **Images.** Compressed in the browser, then uploaded to Cloudinary.
- **SEO.** Sitemap, robots file, structured data, and city pages such as `/suits-in/lahore`.

## Project structure

```
app/(site)/     customer pages: shop, product, cart, checkout, policies
app/admin/      owner panel: suits, orders, sales, settings
components/     shared UI
lib/            Firebase, uploads, prices, translations (en / ur)
firestore.rules database access rules
```

## Run it locally

```bash
npm install
cp .env.example .env.local   # fill in Firebase and Cloudinary keys
npm run dev
```

Set `NEXT_PUBLIC_DEMO=1` to preview the design with sample suits, no Firebase needed.

Full setup, including Firebase rules and deployment, is in [SETUP.md](SETUP.md).

---

Built by [Muhammad Asad Ullah](https://muhammad-asad-ullah.netlify.app).
