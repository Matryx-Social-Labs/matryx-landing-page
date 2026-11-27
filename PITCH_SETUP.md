# Pitch Page Setup Guide

## 🎯 Overview

The investor pitch page has been created at `/pitch` route. This guide explains how to set up the subdomain `pitch.matrixsociallabs.com` on Vercel.

## 📍 Access the Pitch Page

- **Canonical**: `https://pitch.matrixsociallabs.com/`. `proxy.ts` renders the page at `/` on that host, folds `/pitch` back to `/`, and sends every other page path to `https://www.matrixsociallabs.com`.
- **Old URL**: `https://matrixsociallabs.com/pitch` and `https://www.matrixsociallabs.com/pitch` 308 to the subdomain.
- **Local and preview**: `http://localhost:3000/pitch` (and `/pitch` on any `*.vercel.app` URL) still serve the page. To exercise the subdomain rules locally: `curl -H 'Host: pitch.matrixsociallabs.com' localhost:3000/`.
- **Gate**: set `PITCH_PASSWORD` on the Vercel project (Production). Unset locks the page on production (no password opens it); previews and local stay public. The unlock cookie is host-only, set on the subdomain.
- The page is `noindex` (meta tag and an `X-Robots-Tag` header on the pitch host) and is not in the sitemap.

## 🚀 Setting Up Subdomain on Vercel

### Option 1: Same Project, Different Domain (Recommended)

This is the simplest approach - add the subdomain to your existing Vercel project.

#### Steps:

1. **Go to Vercel Dashboard**
   - Navigate to your project: `matryx-landing-page`
   - Go to **Settings** → **Domains**

2. **Add the Subdomain**
   - Click **Add Domain**
   - Enter: `pitch.matrixsociallabs.com`
   - Click **Add**

3. **Vercel will provide DNS instructions**
   - You'll see something like:
     ```
     Type: CNAME
     Name: pitch
     Value: cname.vercel-dns.com
     ```

4. **Configure DNS in your domain provider**
   - Go to your DNS provider (where you manage `matrixsociallabs.com`)
   - Add a new CNAME record:
     - **Name/Host**: `pitch`
     - **Value/Target**: `cname.vercel-dns.com` (or the value Vercel provides)
     - **TTL**: 3600 (or default)

5. **Wait for DNS Propagation**
   - Usually takes 5-30 minutes
   - You can check status in Vercel dashboard
   - Once verified, the subdomain will automatically route to `/pitch`

### Option 2: Separate Vercel Project (More Isolation)

If you want complete separation, create a new Vercel project.

#### Steps:

1. **Create New Project in Vercel**
   - Import the same Git repository
   - Configure build settings:
     - **Root Directory**: `/` (or leave default)
     - **Build Command**: `npm run build`
     - **Output Directory**: `.next`
     - **Install Command**: `npm install`

2. **Add Custom Domain**
   - In the new project, go to **Settings** → **Domains**
   - Add: `pitch.matrixsociallabs.com`
   - Follow DNS instructions (same as Option 1)

3. **Optional: Route Configuration**
   - If you want the subdomain to show only the pitch page, you can:
     - Create a middleware to redirect root to `/pitch`
     - Or configure Vercel rewrites

## 🔧 Vercel Configuration (Optional)

If you want the subdomain to automatically show the pitch page without `/pitch` in the URL:

### Create `vercel.json` in project root:

```json
{
  "rewrites": [
    {
      "source": "/",
      "destination": "/pitch",
      "has": [
        {
          "type": "host",
          "value": "pitch.matrixsociallabs.com"
        }
      ]
    }
  ]
}
```

This will make `pitch.matrixsociallabs.com` show the pitch page directly.

## 📋 Pitch Page Structure

The pitch page includes all 13 sections from your pitch deck:

1. **Cover Slide** - Hero section with Blend'n branding
2. **Problem** - Interactive statistics and pain points
3. **Solution** - Feature highlights
4. **Product Demo** - Step-by-step flow visualization
5. **Market Size** - TAM/SAM/SOM breakdown with scenarios
6. **Business Model** - Revenue streams
7. **Competition** - Competitive analysis grid
8. **Underlying Magic** - Technology moat
9. **Go-To-Market** - Phased rollout plan
10. **Team** - Founding team showcase
11. **Traction** - Milestones and achievements
12. **Fundraising** - Investment ask and use of funds
13. **Why Invest** - Investment opportunity highlights

## 🎨 Features

- **Scroll Progress Indicator** - Visual progress bar at top
- **Animated Metrics** - Counters that animate on scroll
- **Interactive Charts** - Data visualizations for market size and use of funds
- **Glassmorphism Design** - Consistent with main landing page
- **Smooth Animations** - Framer Motion powered transitions
- **Responsive Design** - Works on all devices

## 🧪 Testing

1. **Local Testing**:
   ```bash
   npm run dev
   # Visit http://localhost:3000/pitch
   ```

2. **Build Test**:
   ```bash
   npm run build
   npm start
   # Visit http://localhost:3000/pitch
   ```

## 📝 Notes

- The pitch page uses the same design system as the main landing page
- All animations are optimized for performance
- The page is fully responsive and works on mobile devices
- All content from your pitch deck has been integrated

## 🆘 Troubleshooting

### DNS Not Working?
- Check DNS propagation: Use `dig pitch.matrixsociallabs.com` or online DNS checker
- Verify CNAME record is correct
- Wait up to 48 hours for full propagation (usually much faster)

### Subdomain Shows Main Page?
- Add the `vercel.json` rewrite configuration (see above)
- Or ensure you're accessing `/pitch` route

### Build Errors?
- Run `npm run build` locally to check for errors
- Ensure all dependencies are installed: `npm install`

## ✅ Next Steps

1. Deploy to Vercel (if not already deployed)
2. Add the subdomain in Vercel dashboard
3. Configure DNS with your domain provider
4. Test the subdomain once DNS propagates
5. Share `pitch.matrixsociallabs.com` with investors!

---

**Need Help?** Check Vercel's documentation: https://vercel.com/docs/concepts/projects/domains

