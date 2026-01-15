import OpenAI from 'openai';
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function rankSelector(failed, candidates) {
  const response = await client.chat.completions.create({
    model: 'gpt-4.1',
    messages: [
      { role: 'user', content: JSON.stringify({ failed, candidates }) }
    ]
  });
  return response.choices[0].message.content;
}