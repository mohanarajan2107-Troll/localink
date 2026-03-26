# 🚀 LocalLink — Complete Setup & Deployment Guide

## Step-by-Step Instructions for Supabase + Vercel Deployment

---

## 📋 Prerequisites

Before you begin, make sure you have:

- [x] A **GitHub** account — [github.com](https://github.com)
- [x] A **Supabase** account (free tier available) — [supabase.com](https://supabase.com)
- [x] A **Vercel** account (free tier available) — [vercel.com](https://vercel.com)
- [x] **Git** installed on your computer
- [ ] Optional: **Node.js** installed (only if you want to run locally with a dev server)

---

## Part 1: Setting Up Supabase (Database)

### Step 1.1 — Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and log in
2. Click **"New Project"**
3. Fill in the details:
   - **Name:** `locallink`
   - **Database Password:** Choose a strong password (save it!)
   - **Region:** Choose the closest to your users (e.g., `South Asia (Mumbai)`)
4. Click **"Create new project"**
5. Wait ~2 minutes for the project to be provisioned

### Step 1.2 — Get Your API Keys

1. In your Supabase dashboard, go to **Settings → API**
2. Copy these two values (you'll need them later):

   | Key | Where to find |
   |-----|--------------|
   | **Project URL** | `https://YOUR_PROJECT_ID.supabase.co` |
   | **Anon/Public Key** | Under "Project API keys" → `anon` `public` |

### Step 1.3 — Run the Database Schema

1. In your Supabase dashboard, go to **SQL Editor**
2. Click **"New query"**
3. Open the file `supabase-schema.sql` from this project
4. Copy the **ENTIRE** contents and paste into the SQL Editor
5. Click **"Run"** (or press `Ctrl+Enter`)
6. You should see: `Success. No rows returned`

> ⚠️ **Important:** If you see errors about PostGIS, that's okay — it just means the extension needs to be enabled first. Go to **Database → Extensions** and enable **PostGIS**, then re-run the SQL.

### Step 1.4 — Enable Authentication Providers

#### Google OAuth (Gmail Login):

1. Go to **Authentication → Providers** in Supabase
2. Find **Google** and enable it
3. You'll need Google OAuth credentials:
   - Go to [Google Cloud Console](https://console.cloud.google.com)
   - Create a new project (or select existing)
   - Go to **APIs & Services → Credentials**
   - Click **"Create Credentials" → "OAuth 2.0 Client IDs"**
   - Application type: **Web application**
   - Authorized redirect URIs: `https://YOUR_PROJECT_ID.supabase.co/auth/v1/callback`
   - Copy the **Client ID** and **Client Secret**
4. Paste them in the Supabase Google provider settings
5. Click **Save**

#### Phone OTP:

1. In **Authentication → Providers**, find **Phone**
2. Enable it
3. Supabase uses **Twilio** for SMS. You'll need a Twilio account:
   - Sign up at [twilio.com](https://www.twilio.com)
   - Get your **Account SID**, **Auth Token**, and a phone number
   - Enter these in the Supabase Phone provider settings
4. Click **Save**

> 💡 **Tip:** For testing, you can skip phone auth. The app works in demo mode without it.

### Step 1.5 — Configure Authentication Settings

1. Go to **Authentication → URL Configuration**
2. Set **Site URL** to your Vercel domain (you'll get this in Part 3):
   ```
   https://locallink-your-username.vercel.app
   ```
3. Add **Redirect URLs**:
   ```
   https://locallink-your-username.vercel.app
   http://localhost:3000
   http://127.0.0.1:5500
   ```

### Step 1.6 — Enable Realtime

1. Go to **Database → Replication**
2. Enable replication for these tables:
   - `messages`
   - `private_messages`
   - `posts`
   - `friend_requests`
3. This enables **real-time** updates when new messages/posts are created

---

## Part 2: Configure the Application

### Step 2.1 — Update Supabase Credentials

1. Open the file `js/supabase-client.js`
2. Replace the placeholder values at the top:

```javascript
const SUPABASE_URL = 'https://YOUR_ACTUAL_PROJECT_ID.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_ACTUAL_ANON_KEY_HERE';
```

> 🔐 **Security Note:** The `anon` key is safe to use in frontend code — it's designed to be public. Row Level Security (RLS) policies in the database protect your data.

### Step 2.2 — Test Locally (Optional)

You can test the app locally by opening `index.html` directly in your browser:

**Option A: Direct file**
- Simply double-click `index.html` to open in your browser
- Note: Some features like geolocation may require HTTPS

**Option B: Live Server (VS Code)**
- Install the "Live Server" extension in VS Code
- Right-click `index.html` → "Open with Live Server"
- This serves at `http://127.0.0.1:5500`

**Option C: Python HTTP Server**
```bash
cd c:\MOHANARAJAN\locallink
python -m http.server 3000
```
Then open `http://localhost:3000`

**Option D: Node.js (if installed)**
```bash
npx -y serve .
```

---

## Part 3: Deploy to Vercel

### Step 3.1 — Push to GitHub

1. Initialize Git and push your code:

```bash
cd c:\MOHANARAJAN\locallink

git init
git add .
git commit -m "Initial commit: LocalLink platform with Supabase integration"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/locallink.git
git push -u origin main
```

> 📝 **First**, create a new repository on GitHub:
> 1. Go to [github.com/new](https://github.com/new)
> 2. Repository name: `locallink`
> 3. Make it **Public** or **Private** (your choice)
> 4. Do NOT initialize with README (we already have files)
> 5. Click **"Create repository"**

### Step 3.2 — Connect to Vercel

1. Go to [vercel.com](https://vercel.com) and log in
2. Click **"Add New..." → "Project"**
3. Click **"Import Git Repository"**
4. Select your `locallink` repository from the list
5. Configure the project:

   | Setting | Value |
   |---------|-------|
   | **Project Name** | `locallink` |
   | **Framework Preset** | `Other` |
   | **Root Directory** | `./ ` (leave as default) |
   | **Build Command** | *(leave empty)* |
   | **Output Directory** | `./ ` (leave as default) |
   | **Install Command** | *(leave empty)* |

6. Click **"Deploy"**

### Step 3.3 — Wait for Deployment

- Vercel will deploy your site in ~30 seconds
- Once done, you'll get a URL like: `https://locallink-xxxxx.vercel.app`
- Click the URL to view your live site! 🎉

### Step 3.4 — Set Custom Domain (Optional)

1. Go to your Vercel project → **Settings → Domains**
2. Add your custom domain (e.g., `locallink.yoursite.com`)
3. Follow the DNS configuration instructions Vercel provides

---

## Part 4: Post-Deployment Configuration

### Step 4.1 — Update Supabase Redirect URLs

1. Go back to **Supabase → Authentication → URL Configuration**
2. Update the **Site URL** to your Vercel URL:
   ```
   https://locallink-xxxxx.vercel.app
   ```
3. Add the Vercel URL to **Redirect URLs** as well

### Step 4.2 — Test All Features

Run through this checklist on your live site:

- [ ] **Login page** loads with Google and Phone options
- [ ] **Google login** redirects and authenticates (if configured)
- [ ] **Onboarding flow** completes all 5 steps
- [ ] **Home feed** shows posts with voting
- [ ] **Community chat** sends and receives messages
- [ ] **AI Bot** responds to user messages
- [ ] **Map view** shows user pins
- [ ] **Business page** shows listings and details
- [ ] **Profile page** shows stats and achievements
- [ ] **Leaderboard** displays ranking

### Step 4.3 — Add Sample Data (Optional)

To populate your Supabase database with sample businesses:

1. Go to **Supabase → SQL Editor**
2. Run this SQL:

```sql
-- Insert sample businesses
INSERT INTO public.businesses (id, name, category, icon, description, address, verified, rating, review_count, offer, community_id)
VALUES
    ('b1', 'Chai Junction', 'Cafe & Tea', '☕', 'Best chai in T. Nagar!', '23, South Usman Road', true, 4.6, 128, 'Buy 1 Get 1 Free on weekdays!', 'c1'),
    ('b2', 'Fitness Hub', 'Gym & Fitness', '💪', 'Modern gym with personal training.', '15, Bazullah Road', true, 4.3, 85, '20% off on annual membership', 'c1'),
    ('b3', 'Book Nook', 'Bookstore', '📚', 'Indie bookstore with rare finds.', '8, GN Chetty Road', false, 4.8, 67, NULL, 'c1'),
    ('b4', 'Spice Garden', 'Restaurant', '🍛', 'Authentic South Indian cuisine.', '44, Thyagaraya Road', true, 4.5, 312, 'Flat ₹100 off on orders above ₹500', 'c1'),
    ('b5', 'Style Studio', 'Salon & Spa', '💇', 'Unisex salon with premium services.', '12, Panagal Park Road', true, 4.1, 95, 'Free haircut with any color service', 'c1');
```

---

## Part 5: Ongoing Maintenance

### Updating the App

1. Make changes to your local files
2. Commit and push:
```bash
git add .
git commit -m "Update: description of changes"
git push origin main
```
3. Vercel **automatically** redeploys on every push to `main`

### Monitoring

- **Vercel Dashboard:** View analytics, logs, and deployment status
- **Supabase Dashboard:** Monitor database usage, auth logs, and API requests
- **Free tier limits:**
  - Supabase: 500MB database, 2GB bandwidth, 50K auth users
  - Vercel: 100GB bandwidth, unlimited deployments

### Environment Variables (Security Enhancement)

For production, you can move your Supabase keys to Vercel environment variables:

1. Go to **Vercel → Project Settings → Environment Variables**
2. Add:
   - `VITE_SUPABASE_URL` = your Supabase URL
   - `VITE_SUPABASE_ANON_KEY` = your anon key
3. Update `js/supabase-client.js` to read from `window.ENV` or embed at build time

---

## 🗂️ Project Structure

```
locallink/
├── index.html              # Main HTML entry point
├── vercel.json             # Vercel deployment config
├── supabase-schema.sql     # Database schema (run in Supabase SQL Editor)
├── DEPLOYMENT_GUIDE.md     # This file
├── css/
│   ├── design-system.css   # Design tokens, reset, utilities
│   ├── components.css      # Reusable component styles
│   ├── pages.css           # Page-level styles
│   └── animations.css      # Keyframe animations
└── js/
    ├── supabase-client.js  # Supabase connection & API functions
    ├── mock-data.js        # Demo data for offline mode
    ├── state.js            # App state management
    ├── components.js       # Reusable UI components
    ├── pages.js            # Page renderers
    ├── ai-bot.js           # AI bot engine
    ├── router.js           # Client-side routing
    └── app.js              # Main app logic & event handlers
```

---

## 🔧 Troubleshooting

| Issue | Solution |
|-------|----------|
| "Demo mode" message in console | Update Supabase URL and key in `js/supabase-client.js` |
| Google login not working | Verify OAuth credentials and redirect URLs in both Google Cloud Console and Supabase |
| Phone OTP not sending | Verify Twilio configuration in Supabase phone provider settings |
| Blank page after deploy | Check browser console for errors; verify all file paths are correct |
| RLS errors | Make sure the SQL schema ran completely; check RLS policies |
| Real-time not updating | Ensure tables are added to Supabase Replication settings |
| CSS not loading on Vercel | Verify `vercel.json` is in the root directory |

---

## 📞 Support

- **Supabase Docs:** [supabase.com/docs](https://supabase.com/docs)
- **Vercel Docs:** [vercel.com/docs](https://vercel.com/docs)
- **GitHub Issues:** Create an issue in your repository

---

> 🎉 **Congratulations!** Your LocalLink platform is now live! Share the URL with your community and start connecting locally! 🔗📍
