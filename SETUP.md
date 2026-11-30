# Amaiba Collection setup (no credit card needed)

Firebase (free Spark plan): Auth + Firestore. Photos: Cloudinary free. Hosting: Vercel free.

1. Firebase: create project, enable Email/Password auth, add user amaibacollection@gmail.com, create Firestore database.
2. Cloudinary: sign up free, copy Cloud name, Settings > Upload > Add upload preset: Signing mode UNSIGNED, allowed formats jpg,png,webp, copy the preset name.
3. Copy .env.example to .env.local and fill in all keys.
4. Deploy Firestore rules: npm i -g firebase-tools, firebase login, firebase use --add, firebase deploy --only firestore:rules
5. npm install, npm run dev, open /admin.
6. Go live: push to GitHub, import the repo on vercel.com, paste the same env variables, set NEXT_PUBLIC_SITE_URL to your domain.
7. SEO: Google Search Console, submit /sitemap.xml.
