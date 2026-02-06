# Vercel Deployment Instructions

## Quick Deploy to Vercel

### 1. Install Vercel CLI
```bash
npm i -g vercel
```

### 2. Login to Vercel
```bash
vercel login
```

### 3. Deploy from Frontend Directory
```bash
cd incyte-uganda/frontend
vercel
```

### 4. Set Environment Variables in Vercel Dashboard

Go to your Vercel project dashboard and add these environment variables:

```
NEXT_PUBLIC_COMPANY_NAME=Incyte Uganda
NEXT_PUBLIC_COMPANY_SLOGAN=Home of Quality
NEXT_PUBLIC_CEO_NAME=Patrick Musaazi
NEXT_PUBLIC_PHONE=+256 705 298449
NEXT_PUBLIC_EMAIL=info@incyteuganda.com
NEXT_PUBLIC_LOCATION=Kampala, Uganda
```

### 5. Deploy Again with Environment Variables
```bash
vercel --prod
```

## Alternative: GitHub Integration

1. Push your code to GitHub
2. Connect your GitHub account to Vercel
3. Import the `incyte-uganda/frontend` directory
4. Set environment variables in Vercel dashboard
5. Deploy automatically on push

## What's Deployed

✅ **Homepage** - Professional landing page with company info
✅ **Portfolio** - Photography and videography showcase
✅ **Login** - Authentication page
✅ **Dashboard** - Business management interface
✅ **Responsive Design** - Mobile-friendly layout
✅ **SEO Optimized** - Meta tags and descriptions

## Live URL

After deployment, your site will be available at:
`https://your-project-name.vercel.app`

## Next Steps

For full functionality, you'll need to:
1. Set up backend API (Node.js + PostgreSQL)
2. Implement authentication system
3. Add media storage (Cloudinary/AWS S3)
4. Connect finance, HR, and CRM systems

---

**CEO:** Patrick Musaazi  
**Contact:** +256 705 298449  
**Mobile Money:** +256 705 298449
