const mongoose = require('mongoose');

const ninePageSchema = new mongoose.Schema({
  mainHeading: { type: String, default: 'Your Safety is Our Sacred Promise' },
  subHeading: { type: String, default: 'Four pillars ensuring a secure, confidential, and transformative experience' },
  
  trustTitle: { type: String, default: 'Complete Peace of Mind' },
  trustSubtitle: { type: String, default: 'Your wellbeing is our foundation' },
  trustBadgeTitle: { type: String, default: 'Trusted by 500+ Participants' },
  trustBadgeSubtitle: { type: String, default: 'Zero safety incidents since inception' },
  stateBackground: { type: String, default: '#6F60BF' },
    stateColor: { type: String, default: 'white' },

  stats: [
    {
      value: String,
      label: String,
    },
  ],
  
  safetyFeatures: [
    {
      borderColor: String,
      iconColor: String,
      icon: String,
      title: String,
      description: String,
      highlights: [String],
      delay: String,
    },
  ],
  textColor: { type: String, default: 'black' },

  backgroundColor: { type: String, default: '#f9fafb' },
});

module.exports = mongoose.model('NinePage', ninePageSchema);
