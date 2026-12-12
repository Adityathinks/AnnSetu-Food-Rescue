import { User } from '../models/User.js';
import { Donation } from '../models/Donation.js';

// @desc    Get system-wide impact analytics and platform statistics
// @route   GET /api/admin/stats
export const getPlatformStats = async (req, res) => {
  try {
    const totalDonors = await User.countDocuments({ role: 'donor' });
    const totalNGOs = await User.countDocuments({ role: 'ngo' });
    const totalDonations = await Donation.countDocuments();
    const availableDonations = await Donation.countDocuments({ status: 'AVAILABLE' });
    const claimedDonations = await Donation.countDocuments({ status: 'CLAIMED' });
    const completedDonations = await Donation.countDocuments({ status: 'DISTRIBUTED' });

    // Aggregate food quantity and people served
    const aggregation = await Donation.aggregate([
      {
        $group: {
          _id: null,
          totalQuantity: { $sum: '$quantity.amount' },
          totalPeopleServed: { $sum: '$peopleServed' }
        }
      }
    ]);

    const totalQuantity = aggregation[0]?.totalQuantity || 0;
    const totalPeopleServed = aggregation[0]?.totalPeopleServed || 0;

    // Food category breakdown
    const categoryStats = await Donation.aggregate([
      {
        $group: {
          _id: '$foodType',
          count: { $sum: 1 },
          quantity: { $sum: '$quantity.amount' }
        }
      }
    ]);

    res.json({
      totalDonors,
      totalNGOs,
      totalDonations,
      availableDonations,
      claimedDonations,
      completedDonations,
      totalQuantity,
      totalPeopleServed,
      categoryStats
    });
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    res.status(500).json({ message: 'Failed to retrieve platform analytics' });
  }
};

// @desc    Get all registered users with filter
// @route   GET /api/admin/users
export const getAllUsers = async (req, res) => {
  try {
    const { role } = req.query;
    const filter = role ? { role } : {};
    const users = await User.find(filter).select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Failed to retrieve users' });
  }
};

// @desc    Verify or toggle verification of NGO
// @route   PUT /api/admin/users/:id/verify
export const toggleVerifyUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.isVerified = !user.isVerified;
    await user.save();

    res.json({
      message: `User ${user.isVerified ? 'verified' : 'unverified'} successfully`,
      user
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update user verification' });
  }
};
