# Setup Instructions

## Quick Start (5 minutes)

### 1. Get Your API Key

1. Go to [https://console.anthropic.com/](https://console.anthropic.com/)
2. Sign up or log in
3. Navigate to "API Keys"
4. Click "Create Key"
5. Copy your API key (starts with `sk-ant-`)

### 2. Configure Environment

Open `.env.local` and replace the placeholder:

```bash
ANTHROPIC_API_KEY=sk-ant-your-actual-key-here
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Development Server

```bash
npm run dev
```

### 5. Open Your Browser

Visit [http://localhost:3000](http://localhost:3000)

🎉 **You're done!** Start chatting with your college bot.

---

## Detailed Setup

### Prerequisites

- **Node.js:** Version 18.0 or higher
  - Check: `node --version`
  - Download: [nodejs.org](https://nodejs.org/)

- **npm:** Comes with Node.js
  - Check: `npm --version`

- **Anthropic API Key:** Required for AI responses
  - Get it: [console.anthropic.com](https://console.anthropic.com/)

### Installation Steps

#### Step 1: Navigate to Project

```bash
cd college-chatbot
```

#### Step 2: Install Dependencies

```bash
npm install
```

This installs:
- Next.js 14
- React 19
- Tailwind CSS
- Anthropic SDK
- TypeScript

#### Step 3: Environment Configuration

1. Locate `.env.local` in the project root
2. Open it in a text editor
3. Replace `your_api_key_here` with your actual Anthropic API key:

```
ANTHROPIC_API_KEY=sk-ant-api03-xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

**Important:** Never commit this file to Git (it's already in `.gitignore`)

#### Step 4: Verify Setup

Check that all files are in place:

```
college-chatbot/
├── app/
│   ├── api/chat/route.ts
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ChatWindow.tsx
│   ├── ChatInput.tsx
│   └── MessageBubble.tsx
├── data/
│   └── knowledge-base.json
├── lib/
│   └── claude.ts
├── .env.local
└── package.json
```

#### Step 5: Start Development Server

```bash
npm run dev
```

You should see:

```
▲ Next.js 16.2.4
- Local:        http://localhost:3000
- Environments: .env.local

✓ Starting...
✓ Ready in 2.3s
```

#### Step 6: Test the Chatbot

1. Open [http://localhost:3000](http://localhost:3000)
2. Click a quick question button (e.g., "Admission Process")
3. Type a custom question (e.g., "What are the fees?")
4. Verify you get responses

---

## Troubleshooting

### Issue: "Module not found" Error

**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: "Invalid API Key" Error

**Symptoms:** Chat returns error messages

**Solution:**
1. Verify your API key at [console.anthropic.com](https://console.anthropic.com/)
2. Check `.env.local` has the correct key
3. Restart the dev server: `Ctrl+C` then `npm run dev`

### Issue: Port 3000 Already in Use

**Solution:**
```bash
# Use a different port
npm run dev -- -p 3001
```

Or kill the process using port 3000:

**Windows:**
```bash
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
lsof -ti:3000 | xargs kill -9
```

### Issue: Build Fails

**Solution:**
```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

### Issue: Chatbot Not Responding

**Checklist:**
- [ ] API key is set in `.env.local`
- [ ] Dev server is running
- [ ] No console errors in browser (F12)
- [ ] Check terminal for error messages
- [ ] Verify `data/knowledge-base.json` is valid JSON

---

## Development Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

---

## Customization

### Update College Information

Edit `data/knowledge-base.json`:

```json
{
  "question": "Your question",
  "answer": "Your answer"
}
```

See [KNOWLEDGE_BASE_GUIDE.md](KNOWLEDGE_BASE_GUIDE.md) for details.

### Change Styling

Colors are defined in:
- `app/page.tsx` - Main page colors
- `components/*.tsx` - Component colors
- `tailwind.config.ts` - Global theme

### Modify AI Behavior

Edit `lib/claude.ts` to change:
- System prompt
- Response length
- Model version

---

## Next Steps

1. ✅ **Customize Knowledge Base:** Add your college's specific information
2. ✅ **Test Thoroughly:** Try various questions
3. ✅ **Deploy:** Follow [DEPLOYMENT.md](DEPLOYMENT.md) to deploy to Vercel
4. ✅ **Monitor:** Check API usage at [console.anthropic.com](https://console.anthropic.com/)

---

## Getting Help

- **Documentation:** See README.md
- **Knowledge Base:** See KNOWLEDGE_BASE_GUIDE.md
- **Deployment:** See DEPLOYMENT.md
- **Issues:** Check GitHub issues or create a new one

---

## API Costs

- **Knowledge Base Matches:** Free (no API call)
- **AI Responses:** ~$0.003 per request
- **Monthly Estimate:** $3-10 for typical college usage

Monitor usage at [console.anthropic.com](https://console.anthropic.com/)

---

## Security Notes

- ✅ API key is server-side only (never exposed to browser)
- ✅ `.env.local` is in `.gitignore`
- ✅ No user data is stored
- ✅ All API calls go through Next.js API routes

---

**Ready to go?** Run `npm run dev` and start chatting! 🚀
