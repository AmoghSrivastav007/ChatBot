import { NextRequest, NextResponse } from 'next/server';
import knowledgeBase from '@/data/knowledge-base.json';
import { askClaude } from '@/lib/claude';

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Invalid message' },
        { status: 400 }
      );
    }

    const userMessageLower = message.toLowerCase();

    // Search knowledge base for direct match
    const directMatch = knowledgeBase.find((entry) => {
      const questionLower = entry.question.toLowerCase();
      const answerLower = entry.answer.toLowerCase();
      
      // Check if user message contains key words from question or vice versa
      const words = userMessageLower.split(' ').filter(w => w.length > 3);
      return words.some(word => 
        questionLower.includes(word) || answerLower.includes(word)
      );
    });

    // If direct match found, return immediately
    if (directMatch) {
      return NextResponse.json({ reply: directMatch.answer });
    }

    // No direct match - use Claude API with context
    // Get top 3 most relevant KB entries as context
    const relevantEntries = knowledgeBase
      .slice(0, 3)
      .map(entry => `Q: ${entry.question}\nA: ${entry.answer}`)
      .join('\n\n');

    const fullContext = knowledgeBase
      .map(entry => `Q: ${entry.question}\nA: ${entry.answer}`)
      .join('\n\n');

    const reply = await askClaude(message, fullContext);

    return NextResponse.json({ reply });
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      { error: 'Failed to process message' },
      { status: 500 }
    );
  }
}
