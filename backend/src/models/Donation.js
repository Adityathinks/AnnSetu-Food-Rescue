import mongoose from 'mongoose';

const donationSchema = new mongoose.Schema(
  {
    donor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    title: {
      type: String,
      required: [true, 'Please provide a title for the donation'],
      trim: true
    },
    description: {
      type: String,
      trim: true
    },
    foodType: {
      type: String,
      enum: ['cooked_meals', 'raw_food', 'packaged_groceries', 'baked_goods', 'fruits_vegetables'],
      default: 'cooked_meals'
    },
    dietaryType: {
      type: String,
      enum: ['veg', 'non-veg', 'vegan'],
      default: 'veg'
    },
    quantity: {
      amount: {
        type: Number,
        required: [true, 'Please specify quantity amount']
      },
      unit: {
        type: String,
        enum: ['servings', 'kg', 'boxes', 'packets'],
        default: 'servings'
      }
    },
    preparationTime: {
      type: Date,
      default: Date.now
    },
    pickupDeadline: {
      type: Date,
      required: [true, 'Please specify pickup deadline']
    },
    pickupLocation: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        required: true
      },
      address: {
        type: String,
        required: [true, 'Pickup address is required']
      }
    },
    contactPhone: {
      type: String
    },
    imageUrl: {
      type: String
    },
    status: {
      type: String,
      enum: ['AVAILABLE', 'CLAIMED', 'PICKED_UP', 'DISTRIBUTED', 'CANCELLED'],
      default: 'AVAILABLE'
    },
    claimedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    claimedAt: {
      type: Date
    },
    pickedUpAt: {
      type: Date
    },
    distributedAt: {
      type: Date
    },
    peopleServed: {
      type: Number,
      default: 0
    },
    verificationCode: {
      type: String,
      default: () => Math.floor(1000 + Math.random() * 9000).toString()
    },
    notes: {
      type: String
    },
    distributionProof: {
      peopleServed: Number,
      notes: String,
      proofImageUrl: String,
      completedAt: Date
    }
  },
  { timestamps: true }
);

// 2dsphere index for geospatial proximity search
donationSchema.index({ pickupLocation: '2dsphere' });
donationSchema.index({ status: 1 });
donationSchema.index({ pickupDeadline: 1 });

export const Donation = mongoose.model('Donation', donationSchema);
