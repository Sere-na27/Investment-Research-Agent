import { Router } from 'express';
import {
  addHistory,
  clearHistory,
  deleteHistoryItem,
  getHistory,
  getMostSearched,
} from '../controllers/historyController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect);
router.get('/', getHistory);
router.get('/most-searched', getMostSearched);
router.post('/', addHistory);
router.delete('/:id', deleteHistoryItem);
router.delete('/', clearHistory);

export default router;
