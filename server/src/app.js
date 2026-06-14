const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
dotenv.config();

const ussdRoute = require('./routes/ussd');
const authRoute = require('./routes/auth');
const dashboardRoute = require('./routes/dashboard');

const app = express();
app.use(cors());
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Routes
app.use('/ussd', ussdRoute);
app.use('/auth', authRoute);
app.use('/dashboard', dashboardRoute);

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Glam Studio server running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Glam Studio server running on port ${PORT}`);
});

module.exports = app;