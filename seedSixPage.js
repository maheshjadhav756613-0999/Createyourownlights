const mongoose = require('mongoose');
const dotenv = require('dotenv');
const SixPage = require('./models/SixPage');

dotenv.config();
const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/createyourownlights';

const sample = {
  headerBadge: "LIMITED SPOTS AVAILABLE",
  headerBadgeBackgroundColor: 'rgba(103, 232, 249, 0.1)',
  headerBadgeTextColor: '#67E8F9',
  mainHeading: "Ready to Begin Your Transformation?",
  subHeading: "Join our next cohort in Pune and experience a complete nervous system reset",
  
  transformTitle: "Secure Your Spot Today",
  transformDescription: "Limited to 30 participants per batch for personalized attention",
  
  stats: [
    { value: "94%", label: "Report Breakthrough" },
    { value: "30", label: "Spots Only" },
    { value: "2hr", label: "Life-Changing" },
  ],
  
  features: [
    {
      icon: 'fas fa-user-shield',
      title: 'Complete Privacy',
      description: 'Blindfolded environment ensures complete anonymity and psychological safety.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: 'fas fa-heart-circle-check',
      title: 'Emotional Safety',
      description: 'Trained facilitators and medical professionals ensure your wellbeing throughout.',
      color: 'from-pink-500 to-pink-600'
    },
    {
      icon: 'fas fa-brain',
      title: 'Neurological Reset',
      description: 'Science-backed techniques to recalibrate your nervous system and release trauma.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: 'fas fa-people-group',
      title: 'Community Support',
      description: 'Connect with like-minded individuals on a similar journey of transformation.',
      color: 'from-cyan-500 to-cyan-600'
    }
  ],
  
  journeySteps: [
    {
      step: "01",
      title: "Pre-Journey Preparation",
      desc: "Comprehensive consultation and medical checkup to ensure readiness."
    },
    {
      step: "02",
      title: "Immersion Phase",
      desc: "Three days of guided experiences in complete darkness with somatic healing."
    },
    {
      step: "03",
      title: "Integration Support",
      desc: "90-day aftercare program with personalized guidance and community support."
    }
  ],
  
  testimonials: [
    {
      text: "This experience completely shifted my perspective on life. I went in feeling lost and came out with a profound sense of clarity and purpose.",
      author: "Priya Sharma",
      role: "Marketing Professional"
    },
    {
      text: "The blindfold experience allowed me to access emotions I didn't even know I was carrying. It was intense but incredibly healing.",
      author: "Rohan Mehta",
      role: "Software Engineer"
    },
    {
      text: "Three days felt like three years of therapy. The combination of ancient wisdom and modern science is truly transformative.",
      author: "Ananya Desai",
      role: "Yoga Instructor"
    }
  ],
  
  whatsappNumber: '919325756613',
  whatsappMessage: "Hello! I'm interested in booking a spot for the Inner Awakening blindfold experience in Pune. Please provide me with more details.",
  
  backgroundColor: '#0F172A',
};

async function run() {
  try {
    await mongoose.connect(mongoUri, { autoIndex: true });
    console.log('Connected to', mongoUri);

    // Clear existing documents and insert one sample
    await SixPage.deleteMany({});
    const created = await SixPage.create(sample);
    console.log('SixPage seed inserted with id:', created._id.toString());
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed', err);
    process.exit(1);
  }
}

run();