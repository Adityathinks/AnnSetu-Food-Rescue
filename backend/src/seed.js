import { User } from './models/User.js';
import { Donation } from './models/Donation.js';

export const seedDatabase = async () => {
  try {
    const userCount = await User.countDocuments();
    if (userCount > 0) {
      console.log(`ℹ️ Database already populated with ${userCount} users. Skipping seeder.`);
      return;
    }

    console.log(`🌱 Database is empty. Seeding realistic sample users and surplus donations...`);

    // Create Admin
    const admin = await User.create({
      name: 'System Administrator',
      email: 'admin@foodbridge.org',
      password: 'adminpassword123',
      role: 'admin',
      organizationName: 'FoodBridge Kanpur HQ',
      phone: '+91 4444444444',
      address: 'Civil Lines, Near Green Park, Kanpur, UP',
      isVerified: true
    });

    // Create Donors
    const donor1 = await User.create({
      name: 'Aditya Mehra',
      email: 'donor@kanpurbanquets.com',
      password: 'donorpassword123',
      role: 'donor',
      organizationName: 'Ganges Grand Banquet & Catering',
      phone: '+91 1111111111',
      address: 'Swaroop Nagar Main Road, Kanpur, UP',
      location: {
        type: 'Point',
        coordinates: [80.3319, 26.4499]
      },
      isVerified: true
    });

    const donor2 = await User.create({
      name: 'Amit Deshmukh',
      email: 'mess@iitkhostel.edu',
      password: 'donorpassword123',
      role: 'donor',
      organizationName: 'Kalyanpur Engineering Campus Mess',
      phone: '+91 7777777777',
      address: 'GT Road, Kalyanpur, Kanpur, UP',
      location: {
        type: 'Point',
        coordinates: [80.3319, 26.4499]
      },
      isVerified: true
    });

    // Create NGOs
    const ngo1 = await User.create({
      name: 'saurabh sharma',
      email: 'contact@kanpurcare.org',
      password: 'ngopassword123',
      role: 'ngo',
      organizationName: 'Kanpur Seva & Food Relief Foundation',
      phone: '+91 5555555555',
      address: 'Kakadeo Coaching Hub, Kanpur, UP',
      location: {
        type: 'Point',
        coordinates: [80.3319, 26.4499]
      },
      isVerified: true
    });

    const ngo2 = await User.create({
      name: 'yash patel',
      email: 'volunteer@awadhshare.org',
      password: 'ngopassword123',
      role: 'ngo',
      organizationName: 'Awadh Hunger Relief Volunteers',
      phone: '+91 8888888888',
      address: 'Hazratganj Central, Lucknow, UP',
      location: {
        type: 'Point',
        coordinates: [80.3319, 26.4499]
      },
      isVerified: true
    });

    // Create Sample Donations
    const now = new Date();
    const fourHoursLater = new Date(now.getTime() + 4 * 60 * 60 * 1000);
    const sixHoursLater = new Date(now.getTime() + 6 * 60 * 60 * 1000);
    const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);

    // 1. Available Cooked Meals
    await Donation.create({
      donor: donor1._id,
      title: 'Surplus Banquet Dinner Buffet (Paneer Pulao, Dal Makhani & Roti)',
      description: 'Freshly prepared vegetarian dinner buffet from an evening corporate reception. Kept insulated in hot food warmers.',
      foodType: 'cooked_meals',
      dietaryType: 'veg',
      quantity: {
        amount: 85,
        unit: 'servings'
      },
      preparationTime: new Date(now.getTime() - 2 * 60 * 60 * 1000),
      pickupDeadline: fourHoursLater,
      pickupLocation: {
        type: 'Point',
        coordinates: [80.3319, 26.4499],
        address: 'Ganges Grand Banquet, Gate 2, Swaroop Nagar, Kanpur, UP'
      },
      contactPhone: '+91 4444444444',
      status: 'AVAILABLE',
      notes: 'Please bring clean containers or insulated vessels for hygienic transport.'
    });

    // 2. Available Packaged / Baked Goods
    await Donation.create({
      donor: donor2._id,
      title: 'Surplus Freshly Baked Breads, Buns & Tea Snacks',
      description: 'Surplus packaged bread loaves and baked buns from evening student snack distribution.',
      foodType: 'baked_goods',
      dietaryType: 'veg',
      quantity: {
        amount: 45,
        unit: 'packets'
      },
      preparationTime: new Date(now.getTime() - 3 * 60 * 60 * 1000),
      pickupDeadline: tomorrow,
      pickupLocation: {
        type: 'Point',
        coordinates: [80.3319, 26.4499],
        address: 'Hostel Block B Receiving Dock, Kalyanpur, Kanpur, UP'
      },
      contactPhone: '+91 1111111111',
      status: 'AVAILABLE',
      notes: 'Already packed in dry cartons, ready for immediate load.'
    });

    // 3. Claimed Donation (In Progress)
    await Donation.create({
      donor: donor1._id,
      claimedBy: ngo1._id,
      title: 'Fresh Veg Pulao & Mixed Veg Curry',
      description: 'Lunch preparation surplus, properly sealed in food-grade foil containers.',
      foodType: 'cooked_meals',
      dietaryType: 'veg',
      quantity: {
        amount: 50,
        unit: 'servings'
      },
      preparationTime: new Date(now.getTime() - 5 * 60 * 60 * 1000),
      pickupDeadline: sixHoursLater,
      pickupLocation: {
        type: 'Point',
        coordinates: [80.3319, 26.4499],
        address: 'Ganges Grand Banquet, Gate 2, Swaroop Nagar, Kanpur, UP'
      },
      contactPhone: '+91 7777777777',
      status: 'CLAIMED',
      claimedAt: new Date(now.getTime() - 30 * 60 * 1000),
      notes: 'Volunteer van has dispatched for pickup.'
    });

    // 4. Completed / Distributed Donation (Impact record)
    await Donation.create({
      donor: donor2._id,
      claimedBy: ngo2._id,
      title: 'Nutritious Khichdi & Seasonal Vegetable Mix',
      description: 'Fresh lunch batch from hostel mess distributed to nearby temporary shelter settlement.',
      foodType: 'cooked_meals',
      dietaryType: 'veg',
      quantity: {
        amount: 70,
        unit: 'servings'
      },
      preparationTime: new Date(now.getTime() - 24 * 60 * 60 * 1000),
      pickupDeadline: new Date(now.getTime() - 18 * 60 * 60 * 1000),
      pickupLocation: {
        type: 'Point',
        coordinates: [80.3319, 26.4499],
        address: 'Hostel Block B, Kalyanpur, Kanpur, UP'
      },
      contactPhone: '+91 5555555555',
      status: 'DISTRIBUTED',
      claimedAt: new Date(now.getTime() - 20 * 60 * 60 * 1000),
      pickedUpAt: new Date(now.getTime() - 19 * 60 * 60 * 1000),
      distributedAt: new Date(now.getTime() - 17 * 60 * 60 * 1000),
      peopleServed: 70,
      distributionProof: {
        peopleServed: 70,
        notes: 'Successfully distributed at Kidwai Nagar Community Night Shelter, Kanpur, UP.',
        completedAt: new Date(now.getTime() - 17 * 60 * 60 * 1000)
      }
    });

    console.log(`✅ Seeded 1 Admin, 2 Donors, 2 NGOs, and 4 multi-stage sample donations!`);
  } catch (error) {
    console.error(`⚠️ Seeding error:`, error);
  }
};
