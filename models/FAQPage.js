const mongoose = require('mongoose');

const faqPageSchema = new mongoose.Schema({
  badge: { type: String, default: 'COMMON QUESTIONS' },
  mainHeading: { type: String, default: 'Clear Answers to Your Questions' },
  subHeading: { type: String, default: 'Everything you need to know before your transformative journey' },
  
  faqItems: [
    {
      question: String,
      answer: String,
      icon: String,
      color: String,
      features: [
        {
          icon: String,
          text: String,
        },
      ],
    },
  ],
  
  ctaBadge: { type: String, default: 'LIMITED SPACES AVAILABLE' },
  ctaHeading: { type: String, default: 'Only Sacred Spaces Per Batch' },
  ctaSubheading: { type: String, default: 'Secure your spot with a small deposit — early-bird pricing available' },
  
  pricing: {
    earlyBirdPrice: { type: String, default: '₹8,999' },
    regularPrice: { type: String, default: '₹12,999' },
    seatsLeft: { type: Number, default: 18 },
    totalSeats: { type: Number, default: 30 },
  },
  
  contactNumber: { type: String, default: '+91-93257 56613' },
  
  trustBadges: [
    {
      value: String,
      label: String,
    },
  ],
  
  safetyFeatures: [String],
  
  backgroundColor: { type: String, default: '#f9fafb' },
});

module.exports = mongoose.model('FAQPage', faqPageSchema);
