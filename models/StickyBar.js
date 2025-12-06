const mongoose = require('mongoose');

const stickyBarSchema = new mongoose.Schema({
  socialLinks: [
    {
      name: String,
      icon: String,
      url: String,
      color: String,
      hoverColor: String,
    },
  ],
  
  bookingButton: {
    text: { type: String, default: 'Book Your Slot' },
    icon: { type: String, default: 'fas fa-calendar-check' },
    backgroundColor: { type: String, default: '#6B21A8' },
    hoverBackgroundColor: { type: String, default: '#581C87' },
  },
  
  backgroundColor: { type: String, default: 'rgba(255, 255, 255, 0.8)' },
  isEnabled: { type: Boolean, default: true },
});

module.exports = mongoose.model('StickyBar', stickyBarSchema);
