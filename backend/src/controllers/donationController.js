import { Donation } from '../models/Donation.js';

// @desc    Create a new surplus food donation
// @route   POST /api/donations
export const createDonation = async (req, res) => {
  try {
    const {
      title,
      description,
      foodType,
      dietaryType,
      quantity,
      preparationTime,
      pickupDeadline,
      coordinates, // [lng, lat]
      address,
      contactPhone,
      imageUrl,
      notes
    } = req.body;

    if (!title || !quantity?.amount || !pickupDeadline || !address) {
      return res.status(400).json({ message: 'Missing required donation fields' });
    }

    const donationData = {
      donor: req.user._id,
      title,
      description,
      foodType: foodType || 'cooked_meals',
      dietaryType: dietaryType || 'veg',
      quantity: {
        amount: Number(quantity.amount),
        unit: quantity.unit || 'servings'
      },
      preparationTime: preparationTime ? new Date(preparationTime) : new Date(),
      pickupDeadline: new Date(pickupDeadline),
      pickupLocation: {
        type: 'Point',
        coordinates: coordinates && Array.isArray(coordinates) && coordinates.length === 2
          ? [Number(coordinates[0]), Number(coordinates[1])]
          : [80.3319, 26.4499], // Default to Kanpur coordinates if not provided
        address
      },
      contactPhone: contactPhone || req.user.phone || '',
      imageUrl: imageUrl || '',
      notes: notes || ''
    };

    const donation = await Donation.create(donationData);
    const populated = await Donation.findById(donation._id).populate('donor', 'name organizationName phone email');

    // Real-time broadcast to all connected clients
    const io = req.app.get('io');
    if (io) {
      io.emit('new_donation', populated);
    }

    res.status(201).json(populated);
  } catch (error) {
    console.error('Error creating donation:', error);
    res.status(500).json({ message: error.message || 'Failed to create donation' });
  }
};

// @desc    Get donations with optional geospatial and category filters
// @route   GET /api/donations
export const getDonations = async (req, res) => {
  try {
    const { status, foodType, dietaryType, lng, lat, distance } = req.query;
    const filter = {};

    if (status && status !== 'ALL') {
      filter.status = status;
    }

    if (foodType && foodType !== 'ALL') {
      filter.foodType = foodType;
    }

    if (dietaryType && dietaryType !== 'ALL') {
      filter.dietaryType = dietaryType;
    }

    // Geospatial search if coordinates are passed
    if (lng && lat) {
      const maxDistance = Number(distance) || 25000; // default 25km radius
      filter.pickupLocation = {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(lng), parseFloat(lat)]
          },
          $maxDistance: maxDistance
        }
      };
    }

    const donations = await Donation.find(filter)
      .populate('donor', 'name organizationName phone email')
      .populate('claimedBy', 'name organizationName phone email')
      .sort(lng && lat ? undefined : { createdAt: -1 });

    res.json(donations);
  } catch (error) {
    console.error('Error fetching donations:', error);
    res.status(500).json({ message: 'Failed to retrieve donations' });
  }
};

// @desc    Get donation details by ID
// @route   GET /api/donations/:id
export const getDonationById = async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id)
      .populate('donor', 'name organizationName phone email address')
      .populate('claimedBy', 'name organizationName phone email');

    if (!donation) {
      return res.status(404).json({ message: 'Donation not found' });
    }

    res.json(donation);
  } catch (error) {
    res.status(500).json({ message: 'Failed to retrieve donation' });
  }
};

// @desc    Claim an available donation (Atomic lock)
// @route   PUT /api/donations/:id/claim
export const claimDonation = async (req, res) => {
  try {
    const donationId = req.params.id;
    const ngoId = req.user._id;

    // Concurrency-safe atomic check & update
    const updatedDonation = await Donation.findOneAndUpdate(
      { _id: donationId, status: 'AVAILABLE' },
      {
        $set: {
          status: 'CLAIMED',
          claimedBy: ngoId,
          claimedAt: new Date()
        }
      },
      { new: true }
    )
      .populate('donor', 'name organizationName phone email')
      .populate('claimedBy', 'name organizationName phone email');

    if (!updatedDonation) {
      return res.status(409).json({
        message: 'This donation is no longer available or was already claimed by another organization.'
      });
    }

    // Broadcast real-time claim update
    const io = req.app.get('io');
    if (io) {
      io.emit('donation_claimed', updatedDonation);
    }

    res.json({
      message: 'Donation successfully claimed!',
      donation: updatedDonation
    });
  } catch (error) {
    console.error('Error claiming donation:', error);
    res.status(500).json({ message: 'Failed to claim donation' });
  }
};

// @desc    Update donation status (PICKED_UP or DISTRIBUTED)
// @route   PUT /api/donations/:id/status
export const updateDonationStatus = async (req, res) => {
  try {
    const { status, verificationCode, peopleServed, notes, proofImageUrl } = req.body;
    const donation = await Donation.findById(req.params.id);

    if (!donation) {
      return res.status(404).json({ message: 'Donation not found' });
    }

    // Role check: Only donor, claiming NGO, or admin can change status
    const isOwner = donation.donor.toString() === req.user._id.toString();
    const isClaimer = donation.claimedBy?.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isClaimer && !isAdmin) {
      return res.status(403).json({ message: 'Not authorized to update this donation' });
    }

    if (status === 'PICKED_UP') {
      donation.status = 'PICKED_UP';
      donation.pickedUpAt = new Date();
    } else if (status === 'DISTRIBUTED') {
      donation.status = 'DISTRIBUTED';
      donation.distributedAt = new Date();
      donation.peopleServed = Number(peopleServed) || donation.quantity.amount || 0;
      donation.distributionProof = {
        peopleServed: donation.peopleServed,
        notes: notes || '',
        proofImageUrl: proofImageUrl || '',
        completedAt: new Date()
      };
    } else if (status === 'CANCELLED') {
      donation.status = 'CANCELLED';
    }

    await donation.save();

    const populated = await Donation.findById(donation._id)
      .populate('donor', 'name organizationName phone email')
      .populate('claimedBy', 'name organizationName phone email');

    const io = req.app.get('io');
    if (io) {
      io.emit('donation_updated', populated);
    }

    res.json(populated);
  } catch (error) {
    console.error('Error updating donation status:', error);
    res.status(500).json({ message: 'Failed to update donation status' });
  }
};

// @desc    Get donations posted by logged in donor
// @route   GET /api/donations/my-donations
export const getMyDonations = async (req, res) => {
  try {
    const donations = await Donation.find({ donor: req.user._id })
      .populate('claimedBy', 'name organizationName phone email')
      .sort({ createdAt: -1 });

    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: 'Failed to retrieve donor records' });
  }
};

// @desc    Get donations claimed by logged in NGO
// @route   GET /api/donations/my-claims
export const getMyClaims = async (req, res) => {
  try {
    const donations = await Donation.find({ claimedBy: req.user._id })
      .populate('donor', 'name organizationName phone email address')
      .sort({ claimedAt: -1 });

    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: 'Failed to retrieve NGO claims' });
  }
};
