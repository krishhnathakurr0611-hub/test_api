const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());



// Configuration for student/developer details
// These can be configured via environment variables or modified here directly
const DEVELOPER_DETAILS = {
  user_id: process.env.USER_ID || 'krishhnathakurr',
  email: process.env.EMAIL || 'krishhnathakurr.0611@gmail.com',
  roll_number: process.env.ROLL_NUMBER || '0827CI231069'
};

/**
 * @route   GET /bfhl
 * @desc    Returns a predefined operation code
 * @access  Public
 */
app.get('/bfhl', (req, res) => {
  try {
    return res.status(200).json({
      operation_code: 1
    });
  } catch (error) {
    return res.status(500).json({
      is_success: false,
      message: 'Internal Server Error',
      error: error.message
    });
  }
});

/**
 * @route   POST /bfhl
 * @desc    Processes an array of alphanumeric strings and separates numbers and alphabets
 * @access  Public
 */
app.post('/bfhl', (req, res) => {
  try {
    const { data } = req.body;

    // Validate request structure: check if 'data' is present and is an array
    if (!data) {
      return res.status(400).json({
        is_success: false,
        message: "Missing 'data' field in request body."
      });
    }

    if (!Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        message: "'data' must be an array of strings/numbers."
      });
    }

    const numbers = [];
    const alphabets = [];

    // Process each element in the input array
    for (const item of data) {
      // Convert to string to handle case where numbers are passed as integers/floats instead of strings
      const itemStr = String(item).trim();

      if (itemStr === '') continue;

      // Check if it represents an integer number (only digits, with optional leading negative sign)
      if (/^-?\d+$/.test(itemStr)) {
        numbers.push(itemStr);
      }
      // Check if it consists entirely of alphabetic letters (single characters or words)
      else if (/^[a-zA-Z]+$/.test(itemStr)) {
        alphabets.push(itemStr);
      }
      // If it's a mixed string (e.g., "A123") or special characters, we skip or handle it.
      // Based on challenge examples, we filter strictly into numbers and alphabets.
    }

    // Return the formatted response
    return res.status(200).json({
      is_success: true,
      user_id: DEVELOPER_DETAILS.user_id,
      email: DEVELOPER_DETAILS.email,
      roll_number: DEVELOPER_DETAILS.roll_number,
      numbers: numbers,
      alphabets: alphabets
    });

  } catch (error) {
    return res.status(500).json({
      is_success: false,
      message: 'Internal Server Error',
      error: error.message
    });
  }
});

// Middleware for catching JSON parsing errors
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      is_success: false,
      message: 'Invalid JSON payload.'
    });
  }
  next();
});

// Root endpoint check
app.get('/', (req, res) => {
  return res.status(200).json({
    message: 'Bajaj Health Challenge REST API is online.',
    endpoints: {
      GET: '/bfhl',
      POST: '/bfhl'
    }
  });
});

// Catch-all for undefined routes
app.all('*', (req, res) => {
  return res.status(404).json({
    is_success: false,
    message: 'Route not found. Use GET /bfhl or POST /bfhl.'
  });
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
