import SavedReport from '../models/SavedReport.js';
import asyncHandler from '../utils/asyncHandler.js';

export const getReports = asyncHandler(async (req, res) => {
  const reports = await SavedReport.find({ userId: req.user._id })
    .sort({ createdAt: -1 })
    .select('company ticker createdAt report.investmentRecommendation stockData');
  res.json({ success: true, data: reports });
});

export const saveReport = asyncHandler(async (req, res) => {
  const { company, ticker, report, stockData } = req.body;

  if (!company || !report) {
    res.status(400);
    throw new Error('Company and report data are required');
  }

  const saved = await SavedReport.create({
    userId: req.user._id,
    company,
    ticker: ticker?.toUpperCase() || '',
    report,
    stockData: stockData || null,
  });

  res.status(201).json({ success: true, data: saved });
});

export const deleteReport = asyncHandler(async (req, res) => {
  const report = await SavedReport.findOneAndDelete({
    _id: req.params.id,
    userId: req.user._id,
  });

  if (!report) {
    res.status(404);
    throw new Error('Report not found');
  }

  res.json({ success: true, message: 'Report deleted' });
});

export const getReportById = asyncHandler(async (req, res) => {
  const report = await SavedReport.findOne({
    _id: req.params.id,
    userId: req.user._id,
  });

  if (!report) {
    res.status(404);
    throw new Error('Report not found');
  }

  res.json({ success: true, data: report });
});
