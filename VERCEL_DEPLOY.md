# Deploy to Vercel - Step by Step Guide

## Prerequisites
- A GitHub, GitLab, or Bitbucket account
- A Vercel account (free at [vercel.com](https://vercel.com))

## Method 1: Deploy via Vercel Dashboard (Easiest)

### Step 1: Push to Git Repository

1. Initialize git (if not already done):
```bash
git init
```

2. Add all files:
```bash
git add .
```

3. Commit:
```bash
git commit -m "Initial commit - Zerodha TPSL Dashboard"
```

4. Create a repository on GitHub/GitLab/Bitbucket

5. Push to remote:
```bash
git remote add origin <your-repository-url>
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"Add New..."** → **"Project"**
3. Import your Git repository
4. Vercel will auto-detect Next.js settings:
   - **Framework Preset**: Next.js (auto-detected)
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `.next` (auto-detected)
   - **Install Command**: `npm install` (auto-detected)
5. Click **"Deploy"**
6. Wait 2-3 minutes for deployment
7. Your app will be live at `https://your-project-name.vercel.app`

## Method 2: Deploy via Vercel CLI

### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2: Login
```bash
vercel login
```

### Step 3: Deploy
```bash
vercel
```

Follow the prompts:
- Set up and deploy? **Yes**
- Which scope? Select your account
- Link to existing project? **No**
- Project name? (Press Enter for default)
- Directory? (Press Enter for current directory)
- Override settings? **No**

### Step 4: Production Deploy
```bash
vercel --prod
```

## Verify Deployment

1. Visit your deployment URL
2. Test the Save button - it should work!
3. Check API endpoint: `https://your-project.vercel.app/api/save-inputs`

## Troubleshooting

### Build Fails
- Make sure all dependencies are in `package.json`
- Check Vercel build logs for specific errors
- Ensure Node.js version is compatible (Vercel uses Node 18+ by default)

### API Not Working
- Verify the API route is in `pages/api/save-inputs.ts`
- Check Vercel function logs in dashboard
- Ensure you're using POST method

### Environment Variables
If you need to add environment variables later:
1. Go to Project Settings → Environment Variables
2. Add your variables
3. Redeploy

## Your API Endpoint

After deployment, your API will be available at:
```
https://your-project-name.vercel.app/api/save-inputs
```

## Next Steps

- Add a database (MongoDB, PostgreSQL, etc.)
- Add authentication
- Set up custom domain
- Configure environment variables

