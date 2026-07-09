import User from '../models/User.js';
import asyncHandler from '../utils/asyncHandler.js';

export const getPreferences = asyncHandler(async (req, res) => {
  res.json({ success: true, data: req.user.preferences });
});

export const updatePreferences = asyncHandler(async (req, res) => {
  const { theme, notifications, language } = req.body;
  const user = await User.findById(req.user._id);

  if (theme) user.preferences.theme = theme;
  if (notifications !== undefined) user.preferences.notifications = notifications;
  if (language) user.preferences.language = language;

  await user.save();
  res.json({ success: true, data: user.preferences });
});
