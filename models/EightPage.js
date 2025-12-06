const mongoose = require('mongoose');

const eightPageSchema = new mongoose.Schema({
  badge: { type: String, default: 'PERFECT FOR YOU IF' },
  mainHeading: { type: String, default: 'Who Is This Experience Designed For?' },
  subHeading: { type: String, default: 'Discover if this transformative journey aligns with your current needs and aspirations' },
  
  targetAudiences: [
    {
      title: String,
      emoji: String,
      description: String,
      gradient: String,
      bgGradient: String,
      color: String,
      features: [String],
    },
  ],
   textColor: { type: String, default: 'black' },
  backgroundColor: { type: String, default: '#ffffff' },
});

module.exports = mongoose.model('EightPage', eightPageSchema);
