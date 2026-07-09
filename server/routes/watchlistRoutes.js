import { Router } from 'express';
import {
  addToWatchlist,
  getWatchlist,
  removeFromWatchlist,
  toggleFavorite,
} from '../controllers/watchlistController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect);
router.get('/', getWatchlist);
router.post('/', addToWatchlist);
router.delete('/:id', removeFromWatchlist);
router.patch('/:id/favorite', toggleFavorite);

export default router;
