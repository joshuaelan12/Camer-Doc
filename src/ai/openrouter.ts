export const DEEPSEEK_FREE = 'google/gemma-4-31b-it:free';

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export async function openRouterChat(
  messages: ChatMessage[],
  model = DEEPSEEK_FREE,
): Promise<string> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error('OPENROUTER_API_KEY environment variable is not set.');
  }

  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://camerdoc.vercel.app',
      'X-Title': 'CamerDoc',
    },
    body: JSON.stringify({ model, messages, temperature: 0.7, max_tokens: 1024 }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`OpenRouter error ${res.status}: ${errText}`);
  }

  const data = await res.json();
  return (data.choices?.[0]?.message?.content as string) ?? '';
}

/** Strip markdown code fences and extract the first JSON object/array from text. */
export function extractJson(text: string): string {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
  if (fenced) return fenced[1];
  const bare = text.match(/[\[{][\s\S]*[\]}]/);
  if (bare) return bare[0];
  return text;
}
