import express from 'express';
import {
  createDonation,
  getDonations,
  getDonationById,
  claimDonation,
  updateDonationStatus,
  getMyDonations,
  getMyClaims
} from '../controllers/donationController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(getDonations)
  .post(protect, authorize('donor', 'admin'), createDonation);

router.get('/my-donations', protect, authorize('donor', 'admin'), getMyDonations);
router.get('/my-claims', protect, authorize('ngo', 'admin'), getMyClaims);

router.route('/:id')
  .get(getDonationById);

router.put('/:id/claim', protect, authorize('ngo', 'admin'), claimDonation);
router.put('/:id/status', protect, updateDonationStatus);

export default router;
