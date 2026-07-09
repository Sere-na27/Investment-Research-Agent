import { Router } from 'express';
import {
  deleteReport,
  getReportById,
  getReports,
  saveReport,
} from '../controllers/reportController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect);
router.get('/', getReports);
router.post('/', saveReport);
router.get('/:id', getReportById);
router.delete('/:id', deleteReport);

export default router;
