# Netlify Deployment Guide

## ✅ Configuration Complete

The project is now configured for Netlify deployment with the following fixes:

### Files Created/Updated:
1. **netlify.toml** - Netlify configuration
2. **lib/db.ts** - Fixed Prisma client initialization for serverless
3. **package.json** - Added postinstall script for Prisma generation
4. **next.config.ts** - Updated for Netlify compatibility

## 🚀 Deployment Steps

### 1. Connect to Netlify
- Go to [Netlify](https://app.netlify.com)
- Click "Add new site" → "Import an existing project"
- Connect your Git repository (GitHub, GitLab, or Bitbucket)

### 2. Build Settings (Auto-detected)
Netlify will automatically detect:
- **Build command**: `npm run build`
- **Publish directory**: `.next`
- **Node version**: 22

### 3. Environment Variables
Add these in Netlify Dashboard → Site settings → Environment variables:

```
DATABASE_URL=file:./dev.db
NODE_ENV=production
```

⚠️ **Important**: SQLite won't work on Netlify's serverless functions. You'll need to:
- Use a hosted database (PostgreSQL, MySQL, etc.)
- Or use Netlify's serverless functions with a database service like:
  - Supabase (free PostgreSQL)
  - PlanetScale (free MySQL)
  - MongoDB Atlas (free tier)

### 4. Deploy
- Netlify will automatically deploy on every push to your main branch
- Or click "Deploy site" to deploy immediately

## 🔧 Database Setup for Production

### Option 1: Supabase (Recommended - Free)
1. Sign up at [supabase.com](https://supabase.com)
2. Create a new project
3. Get your connection string
4. Update `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
5. Add `DATABASE_URL` to Netlify environment variables

### Option 2: PlanetScale (Free MySQL)
1. Sign up at [planetscale.com](https://planetscale.com)
2. Create a database
3. Get connection string
4. Update schema to use MySQL provider

## 📝 Current Status

✅ Build configuration fixed
✅ Prisma client initialization fixed
✅ TypeScript errors resolved
⚠️ Database: SQLite won't work on Netlify - needs migration to hosted DB

## 🐛 Troubleshooting

If build fails:
1. Check Netlify build logs
2. Ensure `prisma generate` runs (check postinstall script)
3. Verify environment variables are set
4. Check Node version (should be 22)

## 📞 Support

If you encounter issues:
- Check Netlify build logs
- Verify all environment variables are set
- Ensure database connection string is correct

