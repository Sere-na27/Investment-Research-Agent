import SavedReport from '../models/SavedReport.js';
import SearchHistory from '../models/SearchHistory.js';
import generateResearchReport from '../services/geminiService.js';
import { getQuote, searchSymbol } from '../services/stockService.js';
import asyncHandler from '../utils/asyncHandler.js';

export const createResearch = asyncHandler(async (req, res) => {
  const { query, ticker: providedTicker } = req.body;

  if (!query?.trim()) {
    res.status(400);
    throw new Error('Company name or ticker is required');
  }

  let ticker = providedTicker?.toUpperCase() || '';
  let companyName = query.trim();

  if (!ticker) {
    try {
      const searchResults = await searchSymbol(query);
      if (searchResults.length > 0) {
        ticker = searchResults[0].symbol;
        companyName = searchResults[0].description || query;
      }
    } catch {
      // Continue without ticker
    }
  }

  let stockInfo = null;
  if (ticker) {
    try {
      stockInfo = await getQuote(ticker);
      companyName = stockInfo.companyName || companyName;
    } catch {
      // Continue without stock data
    }
  }

  const report = await generateResearchReport(companyName, ticker, stockInfo);

  const saved = await SavedReport.create({
    userId: req.user._id,
    company: companyName,
    ticker,
    report,
    stockData: stockInfo,
  });

  await SearchHistory.create({
    userId: req.user._id,
    query: companyName,
    ticker,
  });

  res.status(201).json({
    success: true,
    data: {
      _id: saved._id,
      company: saved.company,
      ticker: saved.ticker,
      report: saved.report,
      stockData: saved.stockData,
      createdAt: saved.createdAt,
    },
  });
});

export const getResearchById = asyncHandler(async (req, res) => {
  const report = await SavedReport.findOne({
    _id: req.params.id,
    userId: req.user._id,
  });

  if (!report) {
    res.status(404);
    throw new Error('Research report not found');
  }

  res.json({ success: true, data: report });
});

export const getResearchHistory = asyncHandler(async (req, res) => {
  const reports = await SavedReport.find({ userId: req.user._id })
    .sort({ createdAt: -1 })
    .limit(20)
    .select('company ticker createdAt report.investmentRecommendation');

  res.json({ success: true, data: reports });
});

export const deleteResearch = asyncHandler(async (req, res) => {
  const report = await SavedReport.findOneAndDelete({
    _id: req.params.id,
    userId: req.user._id,
  });

  if (!report) {
    res.status(404);
    throw new Error('Research report not found');
  }

  res.json({ success: true, message: 'Research deleted' });
});
