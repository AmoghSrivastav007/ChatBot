# 🚀 Quick Start Guide

Get your College Query Chatbot running in **5 minutes**!

## Step 1: Get API Key (2 minutes)

1. Visit [console.anthropic.com](https://console.anthropic.com/)
2. Sign up or log in
3. Go to "API Keys" → "Create Key"
4. Copy your key (starts with `sk-ant-`)

## Step 2: Configure (1 minute)

Open `.env.local` and paste your API key:

```bash
ANTHROPIC_API_KEY=sk-ant-your-actual-key-here
```

## Step 3: Install (1 minute)

```bash
cd college-chatbot
npm install
```

## Step 4: Run (30 seconds)

```bash
npm run dev
```

## Step 5: Test (30 seconds)

Open [http://localhost:3000](http://localhost:3000)

Click "Admission Process" or type "What are the fees?"

---

## ✅ That's It!

Your chatbot is now running locally.

## 🎨 Customize

Edit `data/knowledge-base.json` to add your college's information:

```json
{
  "question": "Your question here",
  "answer": "Your answer here"
}
```

## 🌐 Deploy to Vercel

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repo
4. Add `ANTHROPIC_API_KEY` in settings
5. Deploy!

**Live in 2 minutes!**

---

## 📚 Need More Help?

- **Setup Issues:** See [SETUP.md](SETUP.md)
- **Deployment:** See [DEPLOYMENT.md](DEPLOYMENT.md)
- **Updating Content:** See [KNOWLEDGE_BASE_GUIDE.md](KNOWLEDGE_BASE_GUIDE.md)
- **Features:** See [FEATURES.md](FEATURES.md)

---

## 🎯 Quick Commands

| Command | What It Does |
|---------|--------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Run production build |

---

## 💡 Pro Tips

1. **Test locally first** before deploying
2. **Update knowledge base** with your college info
3. **Monitor API usage** at console.anthropic.com
4. **Keep API key secret** - never commit to Git

---

## 🆘 Troubleshooting

**Chatbot not responding?**
- Check API key in `.env.local`
- Restart server: `Ctrl+C` then `npm run dev`

**Port 3000 in use?**
```bash
npm run dev -- -p 3001
```

**Build errors?**
```bash
rm -rf .next node_modules
npm install
npm run build
```

---

## 🎉 You're Ready!

Start customizing your chatbot and deploy it to the world!

**Questions?** Check the comprehensive docs in this folder.

---

**Built with Next.js 14 + Claude AI** 🤖
