import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

export async function askClaude(
  userMessage: string,
  knowledgeContext: string
): Promise<string> {
  try {
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system: `You are a helpful college assistant chatbot. Use the provided knowledge base to answer student questions about admissions, fees, courses, hostel, placements, and general college information.

Knowledge Base Context:
${knowledgeContext}

Rules:
- Answer based on the knowledge base when possible
- Be friendly and concise
- If the question is outside the knowledge base scope, politely say you don't have that specific information and suggest contacting the admission office
- Keep responses under 100 words`,
      messages: [
        {
          role: 'user',
          content: userMessage,
        },
      ],
    });

    const textContent = message.content.find((block) => block.type === 'text');
    return textContent && textContent.type === 'text' ? textContent.text : 'Sorry, I could not process that.';
  } catch (error) {
    console.error('Claude API Error:', error);
    return "Sorry, I couldn't understand that. Please try again or contact the admission office at admissions@college.edu";
  }
}
