const mongoose = require('mongoose');

const footerSchema = new mongoose.Schema({
  brandName: { type: String, default: 'InnerLight' },
  tagline: { type: String, default: "Pune's First Blindfold Experience" },
  description: { type: String, default: 'A transformative journey inward through guided blindfold meditation. Experience profound emotional healing and self-discovery in a safe, nurturing environment.' },
  
  socialLinks: [
    {
      name: String,
      icon: String,
      url: String,
      color: String,
    },
  ],
  
  batchStatus: {
    text: { type: String, default: 'Next Batch Opening Soon' },
    spotsAvailable: { type: Number, default: 30 },
    batchMonth: { type: String, default: 'March 2024' },
  },
  
  contactInfo: {
    location: { type: String, default: 'Pune, Maharashtra' },
    country: { type: String, default: 'India' },
    locationNote: { type: String, default: 'Secure, confidential venue' },
    phone: { type: String, default: '+91 93257 56613' },
    phoneHours: { type: String, default: 'Mon-Sun, 9AM-8PM' },
    phoneNote: { type: String, default: 'Direct WhatsApp available' },
    email: { type: String, default: 'connect@innerlightpune.com' },
    emailNote: { type: String, default: 'We reply within 2 hours' },
    whatsappLink: { type: String, default: 'https://wa.me/919325756613' },
  },
  
  copyright: { type: String, default: 'InnerLight Experience. All rights reserved.' },
  copyrightSubtext: { type: String, default: "Pune's first neuroscience-backed blindfold journey." },
  
  backgroundColor: { type: String, default: '#FFFFFF' },
  borderColor: { type: String, default: '#8A2BE2' },
});

module.exports = mongoose.model('Footer', footerSchema);
