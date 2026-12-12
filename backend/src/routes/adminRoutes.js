import express from 'express';
import { getPlatformStats, getAllUsers, toggleVerifyUser } from '../controllers/adminController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// Public platform impact statistics for landing page and overview
router.get('/stats', getPlatformStats);

// Protected administrative management routes
router.use(protect);
router.use(authorize('admin'));

router.get('/users', getAllUsers);
router.put('/users/:id/verify', toggleVerifyUser);

export default router;
