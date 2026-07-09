import { getCandles, getMarketNews, getQuote, searchSymbol } from '../services/stockService.js';
import asyncHandler from '../utils/asyncHandler.js';

export const searchStocks = asyncHandler(async (req, res) => {
  const { q } = req.query;
  if (!q?.trim()) {
    res.status(400);
    throw new Error('Search query is required');
  }
  const results = await searchSymbol(q);
  res.json({ success: true, data: results });
});

export const getStockQuote = asyncHandler(async (req, res) => {
  const { symbol } = req.params;
  const quote = await getQuote(symbol.toUpperCase());
  res.json({ success: true, data: quote });
});

export const getStockChart = asyncHandler(async (req, res) => {
  const { symbol } = req.params;
  const { range = '1M' } = req.query;
  const chart = await getCandles(symbol.toUpperCase(), range);
  res.json({ success: true, data: chart });
});

export const getMarketOverview = asyncHandler(async (req, res) => {
  const symbols = ['AAPL', 'GOOGL', 'MSFT', 'AMZN', 'TSLA'];
  const quotes = await Promise.all(
    symbols.map(async (symbol) => {
      try {
        return await getQuote(symbol);
      } catch {
        return { symbol, error: true };
      }
    })
  );
  const news = await getMarketNews().catch(() => []);
  res.json({ success: true, data: { quotes: quotes.filter((q) => !q.error), news } });
});
