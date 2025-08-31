
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();
const connectDB = require('./config/db');

// routes
const authRoutes = require('./routes/authRoutes');
const recipeRoutes = require('./routes/recipeRoutes');
const pantryRoutes = require('./routes/pantryRoutes');
const aiRoutes = require('./routes/aiRoutes');

const app = express();

// middleware
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

// health route
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Recipe Recommendation Backend is running 🚀' });
});

// api routes
app.use('/api/auth', authRoutes);
app.use('/api/recipes', recipeRoutes);
app.use('/api/pantry', pantryRoutes);
app.use('/api/ai', aiRoutes);

// connect db on startup
connectDB();

module.exports = app;
