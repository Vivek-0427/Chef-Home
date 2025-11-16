// server.js - Backend API with Express and MongoDB

const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();

// Middleware
app.use(express.json());
app.use(cors({
    origin: true, // Allow all origins
    credentials: true // Allow credentials
}));

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/chefbooking', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', () => {
  console.log('Connected to MongoDB');
});

// User Schema
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: String,
  password: { type: String, required: true },
  userType: { type: String, enum: ['customer', 'chef'], required: true },
  address: String, // Add address field for customer location
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// Chef Schema
const chefSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  specialty: { type: String, required: true },
  rating: { type: Number, default: 0 },
  experience: String,
  price: String,
  location: String,
  description: String,
  reviews: [{
    name: String,
    rating: Number,
    comment: String,
    date: { type: Date, default: Date.now }
  }]
});

const Chef = mongoose.model('Chef', chefSchema);

// Booking Schema
const bookingSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  chefId: { type: mongoose.Schema.Types.ObjectId, ref: 'Chef', required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  cuisine: String,
  guests: Number,
  customerLocation: String, // Add customer location field
  status: { type: String, enum: ['pending', 'accepted', 'rejected', 'completed'], default: 'pending' },
  createdAt: { type: Date, default: Date.now }
});

const Booking = mongoose.model('Booking', bookingSchema);

// Contact Form Schema
const contactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  howDidYouFindUs: String,
  feedback: String,
  createdAt: { type: Date, default: Date.now }
});

const Contact = mongoose.model('Contact', contactSchema);

// JWT Secret
const JWT_SECRET = 'your-secret-key-change-in-production';

// Middleware to verify JWT token
const verifyToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  
  if (!token) {
    return res.status(403).json({ message: 'No token provided' });
  }

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: 'Unauthorized' });
    }
    req.userId = decoded.id;
    req.userType = decoded.userType;
    next();
  });
};

// ============ ROUTES ============

// Add a simple health check route
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Contact Form Submission
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, howDidYouFindUs, feedback } = req.body;

    // Validate required fields
    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email are required' });
    }

    // Create contact submission
    const contact = new Contact({
      name,
      email,
      howDidYouFindUs,
      feedback
    });

    await contact.save();
    res.status(201).json({ message: 'Thank you for your feedback! We will get back to you soon.' });
  } catch (error) {
    res.status(500).json({ message: 'Error submitting contact form', error: error.message });
  }
});

// User Registration
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, phone, password, userType, chefCode, address } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // For chef registration, verify chef code
    if (userType === 'chef') {
      // In a real application, this would be more sophisticated
      // For now, we'll use a simple verification code
      const validChefCodes = ['CHEF2025', 'PROCHF25', 'BANGCHF'];
      
      if (!chefCode) {
        return res.status(400).json({ message: 'Chef verification code is required for chef registration' });
      }
      
      if (!validChefCodes.includes(chefCode.toUpperCase())) {
        return res.status(400).json({ message: 'Invalid chef verification code. Please contact admin for a valid code.' });
      }
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = new User({
      name,
      email,
      phone,
      address: userType === 'customer' ? address : undefined, // Only store address for customers
      password: hashedPassword,
      userType
    });

    await user.save();

    // If chef, create chef profile
    if (userType === 'chef') {
      const chef = new Chef({
        userId: user._id,
        name,
        specialty: 'Not specified',
        rating: 0,
        experience: '0 years',
        price: '₹0/session',
        location: 'Bangalore',
        description: 'New chef on the platform',
        reviews: []
      });
      await chef.save();
    }

    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error registering user', error: error.message });
  }
});

// User Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password, userType } = req.body;

    // Find user
    const user = await User.findOne({ email, userType });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user._id, userType: user.userType },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        userType: user.userType
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error logging in', error: error.message });
  }
});

// Get all chefs
app.get('/api/chefs', async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};

    if (search) {
      query = {
        $or: [
          { specialty: { $regex: search, $options: 'i' } },
          { name: { $regex: search, $options: 'i' } }
        ]
      };
    }

    const chefs = await Chef.find(query);
    res.json(chefs);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching chefs', error: error.message });
  }
});

// Get single chef
app.get('/api/chefs/:id', async (req, res) => {
  try {
    const chef = await Chef.findById(req.params.id);
    if (!chef) {
      return res.status(404).json({ message: 'Chef not found' });
    }
    res.json(chef);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching chef', error: error.message });
  }
});

// Create booking
app.post('/api/bookings', verifyToken, async (req, res) => {
  try {
    const { chefId, date, time, cuisine, guests, customerLocation } = req.body;

    // Validate that the date is not in the past
    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Reset time part for comparison
    
    if (selectedDate < today) {
      return res.status(400).json({ message: 'Cannot book for a date in the past. Please select a date that is today or in the future.' });
    }

    const booking = new Booking({
      customerId: req.userId,
      chefId,
      date,
      time,
      cuisine,
      guests,
      customerLocation // Include customer location in booking
    });

    await booking.save();
    res.status(201).json({ message: 'Booking created successfully', booking });
  } catch (error) {
    res.status(500).json({ message: 'Error creating booking', error: error.message });
  }
});

// Get customer bookings
app.get('/api/bookings/customer', verifyToken, async (req, res) => {
  try {
    const bookings = await Booking.find({ customerId: req.userId })
      .populate('chefId')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching bookings', error: error.message });
  }
});

// Get chef bookings
app.get('/api/bookings/chef', verifyToken, async (req, res) => {
  try {
    const chef = await Chef.findOne({ userId: req.userId });
    if (!chef) {
      return res.status(404).json({ message: 'Chef profile not found' });
    }

    const bookings = await Booking.find({ chefId: chef._id })
      .populate('customerId')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching bookings', error: error.message });
  }
});

// Update booking status (chef only)
app.patch('/api/bookings/:id/status', verifyToken, async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    booking.status = status;
    await booking.save();

    res.json({ message: 'Booking status updated', booking });
  } catch (error) {
    res.status(500).json({ message: 'Error updating booking', error: error.message });
  }
});

// Add review to chef
app.post('/api/chefs/:id/reviews', verifyToken, async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const chef = await Chef.findById(req.params.id);

    if (!chef) {
      return res.status(404).json({ message: 'Chef not found' });
    }

    const user = await User.findById(req.userId);
    
    chef.reviews.push({
      name: user.name,
      rating,
      comment,
      date: new Date()
    });

    // Update average rating
    const totalRating = chef.reviews.reduce((sum, review) => sum + review.rating, 0);
    chef.rating = totalRating / chef.reviews.length;

    await chef.save();
    res.json({ message: 'Review added successfully', chef });
  } catch (error) {
    res.status(500).json({ message: 'Error adding review', error: error.message });
  }
});

// Get chef dashboard stats
app.get('/api/chef/stats', verifyToken, async (req, res) => {
  try {
    const chef = await Chef.findOne({ userId: req.userId });
    if (!chef) {
      return res.status(404).json({ message: 'Chef profile not found' });
    }

    const totalBookings = await Booking.countDocuments({ chefId: chef._id });
    const thisMonthBookings = await Booking.countDocuments({
      chefId: chef._id,
      createdAt: { $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1) }
    });

    res.json({
      totalBookings,
      thisMonthBookings,
      rating: chef.rating || 0
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching stats', error: error.message });
  }
});

// Start server
const PORT = process.env.PORT || 5003;
app.listen(PORT, () => {
  console.log(`Server running on port http://localhost:${PORT}`);
});