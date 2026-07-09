import mongoose from 'mongoose';

const likedCompanySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    companyName: {
      type: String,
      required: true,
      trim: true,
    },
    ticker: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
    },
    isFavorite: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

likedCompanySchema.index({ userId: 1, ticker: 1 }, { unique: true });

const LikedCompany = mongoose.model('LikedCompany', likedCompanySchema);
export default LikedCompany;
