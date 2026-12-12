import mongoose from 'mongoose';

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/food_waste_management';
  
  try {
    // Attempt standard connection first with 2.5s timeout
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2500
    });
    console.log(`✅ Connected to external/local MongoDB: ${conn.connection.host}`);
    return conn;
  } catch (err) {
    console.warn(`⚠️ Could not connect to default MongoDB URI (${err.message}).`);
    console.log(`🚀 Booting local embedded MongoDB (v7.0.14) for seamless local execution...`);
    
    try {
      const { MongoMemoryServer } = await import('mongodb-memory-server');
      const mongod = await MongoMemoryServer.create({
        binary: {
          version: '7.0.14' // Compatible with macOS Monterey (12.x) and newer
        }
      });
      const memoryUri = mongod.getUri();
      const conn = await mongoose.connect(memoryUri);
      console.log(`✅ Embedded MongoDB is running at: ${memoryUri}`);
      return conn;
    } catch (memErr) {
      console.error(`❌ Critical: Failed to launch embedded MongoDB:`, memErr);
      process.exit(1);
    }
  }
};
