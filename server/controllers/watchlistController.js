import LikedCompany from '../models/LikedCompany.js';
import asyncHandler from '../utils/asyncHandler.js';

export const getWatchlist = asyncHandler(async (req, res) => {
  const watchlist = await LikedCompany.find({ userId: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, data: watchlist });
});

export const addToWatchlist = asyncHandler(async (req, res) => {
  const { companyName, ticker, isFavorite } = req.body;

  if (!companyName || !ticker) {
    res.status(400);
    throw new Error('Company name and ticker are required');
  }

  const existing = await LikedCompany.findOne({
    userId: req.user._id,
    ticker: ticker.toUpperCase(),
  });

  if (existing) {
    res.status(400);
    throw new Error('Company already in watchlist');
  }

  const item = await LikedCompany.create({
    userId: req.user._id,
    companyName,
    ticker: ticker.toUpperCase(),
    isFavorite: isFavorite || false,
  });

  res.status(201).json({ success: true, data: item });
});

export const removeFromWatchlist = asyncHandler(async (req, res) => {
  const item = await LikedCompany.findOneAndDelete({
    _id: req.params.id,
    userId: req.user._id,
  });

  if (!item) {
    res.status(404);
    throw new Error('Watchlist item not found');
  }

  res.json({ success: true, message: 'Removed from watchlist' });
});

export const toggleFavorite = asyncHandler(async (req, res) => {
  const item = await LikedCompany.findOne({
    _id: req.params.id,
    userId: req.user._id,
  });

  if (!item) {
    res.status(404);
    throw new Error('Watchlist item not found');
  }

  item.isFavorite = !item.isFavorite;
  await item.save();

  res.json({ success: true, data: item });
});
