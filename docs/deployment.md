# Deployment Guide (Vercel)

## Prerequisites

- Node.js 18+
- A Vercel account connected to your GitHub repository

## Steps

1. Push the repository to GitHub.
2. Import the repository in the Vercel dashboard.
3. Verify the build settings (auto-detected via `vercel.json`):
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Deploy. No environment variables are required for the default static build.

## Custom Domain

1. Open **Project Settings → Domains** in Vercel.
2. Add your domain and configure the DNS `A` / `CNAME` records as instructed by Vercel.
3. Update `public/sitemap.xml` with your production domain URL.
