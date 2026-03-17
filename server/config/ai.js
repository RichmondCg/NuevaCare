const axios = require('axios');
const dotenv = require('dotenv');

dotenv.config();

const openRouterClient = axios.create({
  baseURL: 'https://openrouter.ai/api/v1',
  headers: {
    'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
    'HTTP-Referer': 'http://localhost:5173', // Required by OpenRouter
    'X-Title': 'Clinic Booking AI Assistant', // Optional but recommended
    'Content-Type': 'application/json'
  }
});

module.exports = openRouterClient;
