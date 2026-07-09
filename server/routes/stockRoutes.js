import { Router } from 'express';
import {
  getMarketOverview,
  getStockChart,
  getStockQuote,
  searchStocks,
} from '../controllers/stockController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/search', searchStocks);
router.get('/market/overview', getMarketOverview);
router.use(protect);
router.get('/:symbol/chart', getStockChart);
router.get('/:symbol', getStockQuote);

export default router;
