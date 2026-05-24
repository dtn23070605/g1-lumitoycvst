# LumiToy Website

AR Educational Toys for Kids — Built with Next.js 14

## Pages
- `/` — Products homepage
- `/about` — About Us, Mission, Team
- `/news` — News & Updates
- `/contact` — Contact Form

## How to Deploy on Vercel (Free)

### Step 1 — Push to GitHub
1. Go to [github.com](https://github.com) and create a free account
2. Click **"New repository"** → name it `lumitoy-website` → click **Create**
3. Upload all files from this folder into the repository (drag & drop works)

### Step 2 — Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) and sign up with your GitHub account (free)
2. Click **"Add New Project"**
3. Select your `lumitoy-website` repository
4. Vercel auto-detects Next.js — just click **Deploy**
5. Done! Your site is live at `lumitoy-website.vercel.app` in ~1 minute

### Step 3 — Customize
- **Team names/photos**: Edit `app/about/page.js` → find the `team` array
- **Product images**: Replace emoji in `app/page.js` with `<img>` tags pointing to your product photos
- **Social links**: Edit `app/layout.js` → find the Footer section
- **Contact details**: Edit `app/contact/page.js` → update email, phone, address

## Local Development
```bash
npm install
npm run dev
# Open http://localhost:3000
```

## Tech Stack
- Next.js 14 (App Router)
- Pure CSS (no Tailwind needed)
- Google Fonts (Baloo 2 + Nunito)
- No external dependencies
