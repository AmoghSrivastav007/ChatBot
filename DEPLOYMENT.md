# Deployment Guide

## Deploy to Vercel (Recommended)

### Step 1: Prepare Your Repository

1. Make sure your code is pushed to GitHub:
```bash
git add .
git commit -m "Initial commit - College Query Chatbot"
git push origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click "Add New Project"
3. Import your `college-chatbot` repository
4. Configure your project:
   - **Framework Preset:** Next.js (auto-detected)
   - **Root Directory:** `./` (default)
   - **Build Command:** `npm run build` (default)
   - **Output Directory:** `.next` (default)

### Step 3: Add Environment Variables

In the Vercel project settings:

1. Go to "Settings" → "Environment Variables"
2. Add the following variable:
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** Your Anthropic API key (starts with `sk-ant-`)
   - **Environment:** Production, Preview, Development (select all)
3. Click "Save"

### Step 4: Deploy

1. Click "Deploy"
2. Wait for the build to complete (~2-3 minutes)
3. Your chatbot will be live at `https://your-project.vercel.app`

### Step 5: Test Your Deployment

1. Visit your deployed URL
2. Try the quick question buttons
3. Ask a custom question to test the AI integration

## Troubleshooting

### Build Fails
- Check that all dependencies are in `package.json`
- Verify Node.js version is 18+

### API Key Issues
- Ensure `ANTHROPIC_API_KEY` is set in Vercel environment variables
- Verify the key is valid at [console.anthropic.com](https://console.anthropic.com/)

### Chat Not Working
- Check Vercel function logs for errors
- Verify the API route is accessible at `/api/chat`

## Custom Domain (Optional)

1. Go to your Vercel project settings
2. Navigate to "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

## Environment Variables Reference

| Variable | Description | Required |
|----------|-------------|----------|
| `ANTHROPIC_API_KEY` | Your Anthropic API key for Claude | Yes |

## Monitoring

- View deployment logs in Vercel dashboard
- Monitor API usage at [console.anthropic.com](https://console.anthropic.com/)
- Check function execution time and errors in Vercel Analytics

## Updating Your Deployment

Any push to your main branch will automatically trigger a new deployment on Vercel.

```bash
git add .
git commit -m "Update knowledge base"
git push origin main
```

Vercel will automatically build and deploy your changes.
