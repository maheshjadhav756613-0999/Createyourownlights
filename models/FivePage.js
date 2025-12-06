const mongoose = require('mongoose');

const fivePageSchema = new mongoose.Schema({
  // Hero Section
  heroHeading: { type: String, default: 'Why Choose Our Experience?' },
  heroSubheading: { type: String, default: 'Neuro-Marketing Benefits That Create Lasting Transformation' },
  heroQuote: { type: String, default: "You'll close your eyes. Initial confusion, then a voice triggers childhood memories. After an hour, a small scent links to an old memory. As you cleanse in turmeric water, an old burden lifts." },
  heroBadgeText: { type: String, default: "First in India: Pune's curated blindfold experience" },
  heroButtonText: { type: String, default: 'Reserve Your Spot Now' },
  
  // Stats Section
  stats: [
    {
      value: String,
      label: String,
    },
  ],

  // Benefits Section
  benefitsHeading: { type: String, default: 'The Science Behind Your Transformation' },
  benefitsSubheading: { type: String, default: 'Evidence-based neuro-marketing benefits designed for lasting change' },
  
  benefits: [
    {
      gradient: String,
      iconGradient: String,
      icon: String,
      title: String,
      description: String,
      highlight: String,
      borderColor: String,
      textColor: String,
      highlightColor: String,
    },
  ],

  // Optional color controls for the page
  textColor: String,
  backgroundColor: String,
});

module.exports = mongoose.model('FivePage', fivePageSchema);
