# Deployment Guide for Vercel

## Quick Start

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Test Locally

```bash
npm run dev
```

Visit `http://localhost:3000` to verify everything works.

### Step 3: Deploy to Vercel

#### Option A: Using Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

#### Option B: Using Vercel Dashboard (Recommended)

1. Push your code to GitHub/GitLab/Bitbucket
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your repository
5. Vercel will auto-detect Next.js settings
6. Click "Deploy"

## What Gets Deployed

- **Frontend**: React/Next.js application
- **API Routes**: Serverless functions in `/pages/api/`
- **Static Assets**: CSS and other static files

## API Endpoint

After deployment, your API will be available at:
```
https://your-project.vercel.app/api/save-inputs
```

## Environment Variables

If you need to add environment variables (like database connections):

1. Go to your Vercel project settings
2. Navigate to "Environment Variables"
3. Add your variables
4. Redeploy

## Troubleshooting

### Build Errors

- Make sure all dependencies are in `package.json`
- Check that TypeScript types are correct
- Verify `next.config.js` is properly configured

### API Not Working

- Verify the API route is in `pages/api/` directory
- Check Vercel function logs in the dashboard
- Ensure the request method is POST

### CORS Issues

- Vercel handles CORS automatically for same-origin requests
- For external domains, configure CORS headers in the API route

## Next Steps

1. **Add Database**: Connect to a database (MongoDB, PostgreSQL, etc.) in the API route
2. **Add Authentication**: Implement user authentication if needed
3. **Add Error Logging**: Integrate error tracking (Sentry, etc.)
4. **Add Tests**: Write unit and integration tests


