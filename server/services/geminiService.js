import axios from 'axios';
import { parseAIJson } from '../utils/parseJson.js';
import { getApiErrorMessage } from '../utils/retry.js';

const MODEL = process.env.GEMINI_MODEL?.trim() || 'gemini-2.5-flash-lite';

const RESEARCH_PROMPT = (company, ticker, stockInfo) => {
  const stockSummary = stockInfo
    ? `Stock: price=${stockInfo.price}, change=${stockInfo.changePercent}%, pe=${stockInfo.peRatio}`
    : '';

  return `Create a concise investment report for "${company}"${ticker ? ` (${ticker})` : ''}. ${stockSummary}
Return valid JSON only with keys: companyOverview, businessModel, financialSummary, revenueGrowth, profitability, competitors (array of 3 strings), swotAnalysis (object with strengths, weaknesses, opportunities, threats arrays of 2 strings each), riskFactors (array of 3 strings), recentNews (array of 2 objects with title, summary, date), investmentRecommendation (object with rating as Buy or Hold or Sell, targetPrice string, reasoning string), conclusion.
Keep every text field under 2 sentences.`;
};

const callGemini = async (apiKey, prompt) => {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;
  const { data } = await axios.post(
    url,
    {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.2,
        maxOutputTokens: 1800,
        responseMimeType: 'application/json',
      },
    },
    {
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      timeout: 35000,
    }
  );

  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Empty response from Gemini API');
  return text;
};

export const generateResearchReport = async (company, ticker = '', stockInfo = null) => {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) throw new Error('GEMINI_API_KEY is not configured');

  try {
    const text = await callGemini(apiKey, RESEARCH_PROMPT(company, ticker, stockInfo));
    const report = parseAIJson(text);
    console.log(`Research generated using model: ${MODEL}`);
    return report;
  } catch (error) {
    if (error.response?.status === 429) {
      const err = new Error('Gemini API rate limit reached. Wait 1 minute and try again.');
      err.statusCode = 429;
      throw err;
    }

    let message = getApiErrorMessage(error, 'Gemini API');
    if (error.message?.includes('JSON') || error.name === 'SyntaxError') {
      message = 'AI returned invalid data. Please search again.';
    }
    if (error.code === 'ECONNABORTED') {
      message = 'AI request timed out. Try a well-known ticker like AAPL.';
    }

    const err = new Error(message);
    err.statusCode = error.response?.status || 500;
    throw err;
  }
};

export default generateResearchReport;
