import { Router } from 'express';
import { getPreferences, updatePreferences } from '../controllers/preferencesController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect);
router.get('/', getPreferences);
router.put('/', updatePreferences);

export default router;
