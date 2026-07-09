import { Router } from 'express';
import {
  createResearch,
  deleteResearch,
  getResearchById,
  getResearchHistory,
} from '../controllers/researchController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect);
router.post('/', createResearch);
router.get('/history', getResearchHistory);
router.get('/:id', getResearchById);
router.delete('/:id', deleteResearch);

export default router;
