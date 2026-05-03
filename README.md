# 🪴 Pottery Hub — E-Commerce Website

A complete, production-ready clay & pottery e-commerce website with Supabase backend and Razorpay payment integration.

## 📁 File Structure

```
pottery-hub/
├── index.html          ← Homepage with hero, categories, featured products
├── shop.html           ← Full shop with filters & search
├── about.html          ← About us page
├── contact.html        ← Contact form
├── style.css           ← All styles (responsive, mobile-first)
├── supabase-config.js  ← ⚠️ Configure your keys here
├── cart.js             ← Cart logic (localStorage)
├── auth.js             ← Supabase authentication
├── products.js         ← Product fetching & filtering
├── checkout.js         ← Checkout form + Razorpay payment
└── main.js             ← General UI interactions
```

---

## ⚡ Quick Start (Demo Mode)

Open `index.html` in a browser. Works immediately with demo products — no configuration needed.

---

## 🔧 Full Setup (Production)

### 1. Configure Supabase

1. Go to [app.supabase.com](https://app.supabase.com) → Create a new project
2. Go to **Settings → API** and copy:
   - Project URL
   - `anon` public key
3. Open `supabase-config.js` and replace:
```js
const SUPABASE_URL = 'https://YOUR_PROJECT_ID.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_ANON_KEY_HERE';
```

### 2. Create Database Tables

In Supabase → **SQL Editor**, run the SQL found inside the comment block in `supabase-config.js`. This creates:
- `products` table (with sample data)
- `orders` table
- `profiles` table
- Row Level Security policies
- Auto-create profile trigger

### 3. Configure Razorpay

1. Sign up at [dashboard.razorpay.com](https://dashboard.razorpay.com)
2. Use **Test Mode** for development (starts with `rzp_test_`)
3. Get your Key ID and replace in `supabase-config.js`:
```js
const RAZORPAY_KEY_ID = 'rzp_test_YOUR_KEY_HERE';
```

> ⚠️ **Important**: In production, Razorpay orders must be created server-side.
> Create a backend endpoint (Node.js/Python/etc.) that:
> 1. Receives order amount
> 2. Calls Razorpay Orders API
> 3. Returns `order_id` to frontend
> See `checkout.js` for where to pass the `order_id`.

### 4. Deploy

Upload all files to any static hosting:
- **Vercel**: `vercel deploy`
- **Netlify**: Drag & drop the folder
- **GitHub Pages**: Push to repo, enable Pages
- **Firebase Hosting**: `firebase deploy`

---

## ✨ Features

| Feature | Status |
|---|---|
| Responsive design (mobile-first) | ✅ |
| Product catalog with filtering | ✅ |
| Search products | ✅ |
| Shopping cart (localStorage) | ✅ |
| User login / signup | ✅ Supabase Auth |
| Orders saved to database | ✅ Supabase |
| Razorpay payment | ✅ |
| Demo mode (no config needed) | ✅ |
| Free delivery threshold (₹999) | ✅ |
| Category filtering | ✅ |
| Price range filter | ✅ |
| Sort by price / rating | ✅ |
| Toast notifications | ✅ |
| Scroll animations | ✅ |

---

## 🎨 Customisation

- **Colors**: Edit CSS variables in `style.css` (`:root` block)
- **Products**: Add to Supabase `products` table or edit `DEMO_PRODUCTS` in `products.js`
- **Logo**: Replace the 🪴 emoji with your logo image
- **Delivery charge**: Change `DELIVERY_CHARGE` in `checkout.js`
- **Free delivery threshold**: Change `FREE_DELIVERY_THRESHOLD` in `checkout.js`

---

## 📞 Support

For questions about this codebase, refer to:
- [Supabase Docs](https://supabase.com/docs)
- [Razorpay Docs](https://razorpay.com/docs)
