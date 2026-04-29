# College Query Chatbot

A full-stack college query chatbot built with Next.js 14, Tailwind CSS, and Claude AI API. Get instant answers about college admissions, fees, courses, hostel, placements, and more.

## Features

- 🤖 AI-powered responses using Claude Sonnet 4
- 📚 Built-in FAQ knowledge base for instant answers
- 💬 Clean, modern chat interface
- 📱 Fully responsive (mobile & desktop)
- ⚡ Quick reply buttons for common questions
- 🎨 Beautiful UI with deep navy blue and gold accent colors

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **AI:** Anthropic Claude API (claude-sonnet-4-20250514)
- **Language:** TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Anthropic API key ([Get one here](https://console.anthropic.com/))

### Installation

1. Navigate to the project directory:
```bash
cd college-chatbot
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
   - Open `.env.local` file
   - Replace `your_api_key_here` with your actual Anthropic API key:
```
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxx
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
college-chatbot/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # API route for chat logic
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main chatbot UI
├── components/
│   ├── ChatWindow.tsx            # Chat messages display
│   ├── ChatInput.tsx             # Input box + send button
│   └── MessageBubble.tsx         # Individual message bubble
├── data/
│   └── knowledge-base.json       # College FAQs and info
├── lib/
│   └── claude.ts                 # Claude API helper
└── .env.local                    # Environment variables
```

## How It Works

1. **Knowledge Base Search:** When you ask a question, the chatbot first searches the local knowledge base (`data/knowledge-base.json`) for matching answers
2. **AI Fallback:** If no direct match is found, the question is sent to Claude AI with the knowledge base as context
3. **Smart Responses:** Claude provides intelligent, contextual answers based on the available information

## Customization

### Update College Information

Edit `data/knowledge-base.json` to add or modify college information:

```json
{
  "question": "Your question here",
  "answer": "Your answer here"
}
```

### Change Colors

Modify the color scheme in `app/page.tsx` and component files:
- Primary: `blue-600` (Deep navy blue)
- Accent: `amber-500` (Gold)
- Background: `slate-50` to `blue-50` gradient

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Add environment variable: `ANTHROPIC_API_KEY`
5. Deploy!

## Quick Questions

The chatbot includes 4 quick-reply buttons:
- **Admission Process** - Learn how to apply
- **Fee Structure** - Get fee details
- **Hostel Info** - Hostel availability and costs
- **Placements** - Placement statistics

## API Usage

The chatbot uses the Anthropic Claude API. Costs are minimal:
- Direct knowledge base matches: **Free** (no API call)
- AI-powered responses: ~$0.003 per request

## License

MIT License - feel free to use this project for your college or institution!

## Support

For issues or questions, contact: admissions@college.edu
