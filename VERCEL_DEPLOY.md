# 🚀 Deploying Streamer Clips to Vercel

Complete guide for deploying your application to Vercel with serverless functions.

## Prerequisites

- Vercel account (https://vercel.com) - Create free account
- GitHub account with code pushed
- Git installed locally

## Quick Deploy (3 Steps)

### Step 1: Push Code to GitHub

```powershell
# Navigate to project
cd streamer-clips

# Initialize git if not already done
git init
git add .
git commit -m "Initial commit"

# Add GitHub remote
git remote add origin https://github.com/YOUR_USERNAME/streamer-clips.git
git branch -M main
git push -u origin main
```

### Step 2: Connect to Vercel

1. Go to https://vercel.com
2. Click "New Project"
3. Connect your GitHub account
4. Select `streamer-clips` repository
5. Click "Import"

### Step 3: Configure & Deploy

1. **Framework Preset:** Select "Next.js"
2. **Root Directory:** Leave as `.`
3. **Build & Output Settings:** Default is fine
4. **Environment Variables:** Add:
   ```
   NEXT_PUBLIC_API_URL = /api
   ```
5. Click "Deploy"

**Done!** 🎉 Your app will be live in ~5 minutes

---

## Full Deployment Guide

### What Gets Deployed

```
Frontend:
├─ pages/ ................. Next.js pages
├─ components/ ............ React components
├─ styles/ ................ CSS modules
└─ public/ ................ Static assets

Backend (Serverless Functions):
├─ pages/api/ ............. API routes
└─ (Runs on Vercel Functions)

Configuration:
├─ next.config.js ......... Next.js config
├─ vercel.json ............ Deployment config
└─ .env.local ............. Local variables
```

### Environment Variables

Create `.env.local` file:

```env
# Frontend
NEXT_PUBLIC_API_URL=/api

# Backend (optional for advanced setup)
NODE_ENV=production
```

### Vercel Project Settings

**In Vercel Dashboard:**

1. **Settings** → **Environment Variables**
   ```
   NEXT_PUBLIC_API_URL = /api
   ```

2. **Settings** → **Build & Development Settings**
   - Framework: Next.js
   - Build Command: `next build`
   - Output Directory: `.next`
   - Install Command: `npm install`

3. **Deployments** → Configure production branch

### Production Optimization

**Performance:**
- Vercel auto-optimizes images
- Automatic code splitting
- Static page generation (SSG)

**Monitoring:**
- Real-time analytics
- Error tracking
- Performance metrics

---

## Deploying Updates

### Method 1: Git Push (Recommended)

```powershell
# Make changes locally
git add .
git commit -m "Update feature"
git push origin main
```

Vercel automatically deploys on push!

### Method 2: Manual Deploy

```powershell
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Method 3: GitHub Integration

- Push to `main` branch → Auto-deploys to production
- Push to other branches → Auto-creates preview deployments

---

## Project Structure for Vercel

```
streamer-clips/
├── pages/                    ✅ Next.js pages
│   ├── index.js             (Main page)
│   ├── _document.js         (HTML template)
│   └── api/
│       ├── health.js        (Health check)
│       └── clips/
│           ├── analyze.js   (Generate clip)
│           └── list.js      (List clips)
│
├── components/              ✅ React components
│   ├── ClipUploader.js
│   └── ClipsList.js
│
├── styles/                  ✅ CSS modules
│   ├── Home.module.css
│   ├── ClipUploader.module.css
│   └── ClipsList.module.css
│
├── public/                  ✅ Static files
│   └── (robots.txt, favicon, etc)
│
├── next.config.js           ✅ Next.js config
├── vercel.json              ✅ Vercel config
├── package.json             ✅ Dependencies
└── .env.local               ✅ Local variables
```

---

## API Endpoints

After deployment, access via:

```
Production: https://your-app.vercel.app/api/...

GET  /api/health
POST /api/clips/analyze
GET  /api/clips/list
DELETE /api/clips/:id
```

Test in browser:
```
https://your-app.vercel.app/api/health
```

---

## Troubleshooting

### Build Fails

**Error: "Module not found"**
```powershell
# Check package.json has all dependencies
npm install

# Verify in vercel.json config
```

**Error: "Next.js production build"**
```powershell
# Clear cache and rebuild
vercel --prod --force
```

### API Not Working

**Check endpoint:**
```
https://your-app.vercel.app/api/health
```

**Verify environment variables:**
```
Vercel Dashboard → Settings → Environment Variables
```

**Check logs:**
```
Vercel Dashboard → Deployments → Logs
```

### Slow Performance

**Optimize:**
1. Enable Image Optimization
2. Use Next.js built-in caching
3. Deploy to edge network

---

## Advanced Configuration

### Custom Domain

1. Vercel Dashboard → Settings → Domains
2. Add your domain
3. Follow DNS instructions

### Serverless Function Timeouts

**Default:** 60 seconds (Pro: 900s)

**In vercel.json:**
```json
{
  "functions": {
    "pages/api/**": {
      "maxDuration": 300
    }
  }
}
```

### Environment-Specific Settings

**Production:**
```env
NEXT_PUBLIC_API_URL=https://your-app.vercel.app/api
NODE_ENV=production
```

**Preview:**
```env
NEXT_PUBLIC_API_URL=/api
NODE_ENV=production
```

---

## Monitoring & Analytics

### Vercel Analytics

- **Traffic:** Real-time visitor stats
- **Performance:** Page load times
- **Errors:** Runtime errors
- **Usage:** Function invocations

### Web Vitals

Vercel automatically tracks:
- First Contentful Paint (FCP)
- Largest Contentful Paint (LCP)
- Cumulative Layout Shift (CLS)

---

## Scaling

**Free Tier:**
- 100 GB bandwidth/month
- Unlimited deployments
- Unlimited domains

**Pro Tier:**
- 1 TB bandwidth/month
- Advanced monitoring
- Priority support

---

## Rollback

To revert to previous deployment:

1. Vercel Dashboard → Deployments
2. Find previous deployment
3. Click "Promote to Production"

---

## CI/CD Pipeline

Vercel automatically:
1. Runs on every push
2. Builds Next.js app
3. Runs tests (if configured)
4. Deploys to CDN
5. Creates preview links

---

## Next Steps

1. ✅ Deploy to Vercel
2. ✅ Test all features
3. ✅ Add custom domain
4. ✅ Monitor performance
5. ✅ Enable analytics

---

## Support

**Vercel Docs:** https://vercel.com/docs  
**Next.js Docs:** https://nextjs.org/docs  
**Vercel Support:** https://vercel.com/help

---

## Deployment Checklist

- ✅ Code pushed to GitHub
- ✅ Vercel project created
- ✅ Environment variables set
- ✅ Build succeeds
- ✅ API endpoints working
- ✅ Frontend loads correctly
- ✅ All features tested
- ✅ Custom domain configured (optional)
- ✅ Analytics enabled

---

**Your app is now live on Vercel!** 🚀

Share your deployment URL: `https://your-app.vercel.app`

---

*Last Updated: November 19, 2025*
