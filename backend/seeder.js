const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const products = require('./data/products');

dotenv.config();

const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce';

const importData = async () => {
  try {
    await mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to MongoDB for seeding');

    // Clear existing products (optional)
    await Product.deleteMany();
    console.log('Cleared existing products');

    // Insert sample products
    await Product.insertMany(products);
    console.log('Sample products inserted');

    process.exit();
  } catch (error) {
    console.error('Error seeding data', error);
    process.exit(1);
  }
};

const createAdmin = async () => {
  try {
    await mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true });
    const User = require('./models/User');
    const adminEmail = 'admin@example.com';
    const admin = await User.findOne({ email: adminEmail });
    if (!admin) {
      await User.create({ name: 'Admin', email: adminEmail, password: 'Password123', isAdmin: true });
      console.log('Admin user created: admin@example.com / Password123');
    } else {
      console.log('Admin user already exists');
    }
    process.exit();
  } catch (error) {
    console.error('Error creating admin', error);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true });
    await Product.deleteMany();
    console.log('Products removed');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  if (process.argv[2] === '--admin') createAdmin();
  else importData();
}
