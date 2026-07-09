import mongoose from 'mongoose';

const savedReportSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    company: {
      type: String,
      required: true,
      trim: true,
    },
    ticker: {
      type: String,
      default: '',
      uppercase: true,
      trim: true,
    },
    report: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    stockData: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
  },
  { timestamps: true }
);

const SavedReport = mongoose.model('SavedReport', savedReportSchema);
export default SavedReport;
