// 1. IMPORT PACKAGES
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// 2. INITIALIZE THE EXPRESS APP
const app = express();
const port = process.env.PORT || 5000;

// 3. SETUP MIDDLEWARE
app.use(cors());
app.use(express.json());
app.use('/api/patients', require('./routes/patients'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/superadmin', require('./routes/superadmin'));

// 4. CONNECT TO DATABASE
const mongoURI = process.env.MONGO_URI;

mongoose.connect(mongoURI)
  .then(() => {
    console.log('MongoDB connected successfully!');
    app.listen(port, () => {
      console.log(`Server is running on http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

// --- BASIC TEST ROUTE --- (Good for checking if server is alive)
app.get('/', (req, res) => {
  res.send('Health Portal Backend is running!');
});

// 5. DEFINE API ROUTES (This should be near the end)
app.use('/api/patients', require('./routes/patients'));