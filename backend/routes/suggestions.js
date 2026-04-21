const express        = require('express');
const router         = express.Router();
const Suggestion     = require('../models/Suggestion');
const authMiddleware = require('../middleware/authMiddleware');
const User           = require('../models/User');
const sendEmail      = require('../utils/sendEmail');

// POST /api/suggestions  — PROTECTED: must be logged in
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { category, message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ message: 'Message is required.' });
    }

    // Pull name + email from the logged-in user's DB record
    const user = await User.findById(req.user.id).select('name email');
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    const suggestion = new Suggestion({
      userId:   req.user.id,
      name:     user.name,
      email:    user.email,
      category: category || 'feature',
      message:  message.trim()
    });

    await suggestion.save();

    // 1. Send welcoming "Thank You" email to the user
    const userHtml = `
      <div style="font-family: Arial, sans-serif; color: #333; max-width: 600px; margin: 0 auto; line-height: 1.6;">
        <h2 style="color: #6366f1;">Hi ${user.name},</h2>
        <p>Thank you so much for your suggestion! We're thrilled that you took the time to help us improve the <strong>NODE.JS Study Tracker</strong>.</p>
        <p>We've received your ${category} feedback and our team (Aditya) will look into it right away.</p>
        <p>Happy learning and good luck with your placements!🚀</p>
        <br />
        <p>Best Regards,</p>
        <p><strong>The Study Tracker Team</strong></p>
      </div>
    `;
    // Send email asynchronously without blocking the response
    sendEmail({
      to: user.email,
      subject: '⭐ Thank you for your suggestion!',
      html: userHtml,
    });

    // 2. Send notification to ADMIN (you)
    const adminEmail = process.env.ADMIN_EMAIL || 'adityakuma876@gmail.com';
    const adminHtml = `
      <div style="font-family: Arial, sans-serif; color: #333; max-width: 600px; margin: 0 auto; line-height: 1.6;">
        <h2 style="color: #10b981;">New App Suggestion Received!</h2>
        <p><strong>From:</strong> ${user.name} (${user.email})</p>
        <p><strong>Category:</strong> ${category.toUpperCase()}</p>
        <hr />
        <h3>Feedback Message:</h3>
        <p style="padding: 12px; background: #f4f4f5; border-left: 4px solid #6366f1;">
          ${message}
        </p>
        <hr />
        <p>Time: ${new Date().toLocaleString()}</p>
      </div>
    `;
    sendEmail({
      to: adminEmail,
      subject: `[New Feedback] ${category.toUpperCase()} from ${user.name}`,
      html: adminHtml,
    });

    res.status(201).json({ message: 'Thanks! Your suggestion has been received.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error. Please try again.' });
  }
});

// GET /api/suggestions  — PROTECTED: only logged-in users (could restrict to admin later)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const suggestions = await Suggestion.find()
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });
    res.json(suggestions);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
