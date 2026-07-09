import SearchHistory from '../models/SearchHistory.js';
import asyncHandler from '../utils/asyncHandler.js';

export const getHistory = asyncHandler(async (req, res) => {
  const history = await SearchHistory.find({ userId: req.user._id })
    .sort({ searchedAt: -1 })
    .limit(50);
  res.json({ success: true, data: history });
});

export const addHistory = asyncHandler(async (req, res) => {
  const { query, ticker } = req.body;

  if (!query?.trim()) {
    res.status(400);
    throw new Error('Query is required');
  }

  const entry = await SearchHistory.create({
    userId: req.user._id,
    query: query.trim(),
    ticker: ticker?.toUpperCase() || '',
  });

  res.status(201).json({ success: true, data: entry });
});

export const deleteHistoryItem = asyncHandler(async (req, res) => {
  const entry = await SearchHistory.findOneAndDelete({
    _id: req.params.id,
    userId: req.user._id,
  });

  if (!entry) {
    res.status(404);
    throw new Error('History item not found');
  }

  res.json({ success: true, message: 'History item deleted' });
});

export const clearHistory = asyncHandler(async (req, res) => {
  await SearchHistory.deleteMany({ userId: req.user._id });
  res.json({ success: true, message: 'Search history cleared' });
});

export const getMostSearched = asyncHandler(async (req, res) => {
  const results = await SearchHistory.aggregate([
    { $match: { userId: req.user._id } },
    { $group: { _id: '$query', count: { $sum: 1 }, ticker: { $last: '$ticker' } } },
    { $sort: { count: -1 } },
    { $limit: 5 },
    { $project: { query: '$_id', count: 1, ticker: 1, _id: 0 } },
  ]);
  res.json({ success: true, data: results });
});
