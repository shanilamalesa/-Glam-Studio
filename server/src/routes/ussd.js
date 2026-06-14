const express = require('express');
const router = express.Router();
const { dispatcher } = require('../services/ussd/dispatcher');

router.post('/', async (req, res) => {
  const { sessionId, phoneNumber, text } = req.body;

  try {
    const result = await dispatcher(sessionId, phoneNumber, text);
    res.set('Content-Type', 'text/plain');
    res.send(`${result.type} ${result.message}`);
  } catch (err) {
    console.error('USSD route error:', err);
    res.set('Content-Type', 'text/plain');
    res.send('END Sorry, something went wrong. Please try again later.');
  }
});

module.exports = router;