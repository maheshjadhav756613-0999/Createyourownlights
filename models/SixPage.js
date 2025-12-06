const mongoose = require('mongoose');

const sixPageSchema = new mongoose.Schema({
  headerBadge: { type: String, default: "PUNE'S EXCLUSIVE" },
  headerBadgeBackgroundColor: { type: String, default: 'rgba(103, 232, 249, 0.1)' },
  headerBadgeTextColor: { type: String, default: '#67E8F9' },
  mainHeading: { type: String, default: 'The Inner Awakening' },
  subHeading: { type: String, default: 'A revolutionary blindfold experience combining ancient wisdom with modern neuroscience for profound personal transformation.' },
  
  transformTitle: { type: String, default: 'Transform Your Inner World' },
  transformDescription: { type: String, default: 'Step into a journey of self-discovery where science meets spirituality. Experience profound shifts in just one session.' },
  
  stats: [
    {
      value: String,
      label: String,
    },
  ],
  
  features: [
    {
      icon: String,
      title: String,
      description: String,
      color: String,
    },
  ],
  
  journeySteps: [
    {
      step: String,
      title: String,
      desc: String,
    },
  ],
  
  testimonials: [
    {
      text: String,
      author: String,
      role: String,
    },
  ],
  
  whatsappNumber: { type: String, default: '919325756613' },
  whatsappMessage: { type: String, default: "Hello! I'm interested in booking a spot for the Inner Awakening blindfold experience in Pune. Please provide me with more details." },
  
  backgroundColor: { type: String, default: '#3B1E67' },
});

module.exports = mongoose.model('SixPage', sixPageSchema);