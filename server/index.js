const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory user store (in production, use a database)
const VALID_CREDENTIALS = {
  username: 'admin',
  password: 'admin'
};

// Login endpoint
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  // Validate request body
  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: 'Username and password are required'
    });
  }

  // Check credentials
  if (username === VALID_CREDENTIALS.username && password === VALID_CREDENTIALS.password) {
    return res.status(200).json({
      success: true,
      message: 'Login successful',
      user: { username }
    });
  }

  // Invalid credentials
  return res.status(401).json({
    success: false,
    message: 'Invalid username or password'
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'Server is running' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
