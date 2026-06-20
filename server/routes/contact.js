import express from 'express';
import Message from '../models/Message.js';

const router = express.Router();

// POST /api/contact
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required.',
      });
    }

    const newMessage = new Message({ name, email, message });
    await newMessage.save();

    return res.status(201).json({
      success: true,
      message: 'Message received.',
    });
  } catch (error) {
    console.error('Contact route error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Internal server error.',
    });
  }
});

export default router;
