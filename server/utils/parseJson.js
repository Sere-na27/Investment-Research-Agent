export const parseAIJson = (text) => {
  if (!text?.trim()) throw new Error('Empty AI response');

  let cleaned = text.trim();
  cleaned = cleaned.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '');

  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start === -1 || end === -1) throw new Error('No JSON object found in AI response');

  cleaned = cleaned.slice(start, end + 1);
  cleaned = cleaned.replace(/,\s*([}\]])/g, '$1');
  cleaned = cleaned.replace(/[\x00-\x1F\x7F]/g, ' ');

  try {
    return JSON.parse(cleaned);
  } catch {
    const fixed = cleaned
      .replace(/([{,]\s*)(\w+)(\s*:)/g, '$1"$2"$3')
      .replace(/'/g, '"');
    return JSON.parse(fixed);
  }
};
