// const mongoose = require('mongoose');
// const dotenv = require('dotenv');
// const FivePage = require('./models/FivePage');

// dotenv.config();

// const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/createyourownlights';

// mongoose
//   .connect(mongoUri, { autoIndex: true })
//   .then(() => console.log('MongoDB connected'))
//   .catch((err) => console.error('MongoDB connection error:', err));

// const seedData = {
//   heroHeading: 'Why Choose Our Experience?',
//   heroSubheading: 'Neuro-Marketing Benefits That Create Lasting Transformation',
//   heroQuote: "You'll close your eyes. Initial confusion, then a voice triggers childhood memories. After an hour, a small scent links to an old memory. As you cleanse in turmeric water, an old burden lifts.",
//   heroBadgeText: "First in India: Pune's curated blindfold experience",
//   heroButtonText: 'Reserve Your Spot Now',
  
//   stats: [
//     { value: '94%', label: 'Report Emotional Shift' },
//     { value: '30', label: 'People Per Batch' },
//     { value: '90', label: 'Days Support' },
//     { value: '1st', label: 'In Pune' }
//   ],

//   benefitsHeading: 'The Science Behind Your Transformation',
//   benefitsSubheading: 'Evidence-based neuro-marketing benefits designed for lasting change',
  
//   benefits: [
//     {
//       gradient: 'from-purple-50 to-blue-50',
//       iconGradient: 'purple-gradient',
//       icon: 'fas fa-shield-alt',
//       title: 'Deep Emotional Safety',
//       description: 'Blindfold + buddy + medical checks create a safe bubble; face your shadows without fear.',
//       highlight: 'Trust lowers cortisol; disclosure increases relief.',
//       borderColor: 'border-purple-500',
//       textColor: 'text-purple-800',
//       highlightColor: 'text-purple-700'
//     },
//     {
//       gradient: 'from-blue-50 to-cyan-50',
//       iconGradient: 'blue-gradient',
//       icon: 'fas fa-spa',
//       title: 'Physical Reset',
//       description: 'Turmeric bath and Ayurvedic massage soothe the nervous system physically — harmony between body and mind.',
//       highlight: 'Somatic safety through physical care.',
//       borderColor: 'border-blue-500',
//       textColor: 'text-blue-800',
//       highlightColor: 'text-blue-700'
//     },
//     {
//       gradient: 'from-pink-50 to-rose-50',
//       iconGradient: 'pink-gradient',
//       icon: 'fas fa-brain',
//       title: 'Sensory Recalibration',
//       description: 'Taste/Smell/Touch exercises rewire your brain\'s attention — small things feel more meaningful.',
//       highlight: 'Attention shift through sensory stimulation.',
//       borderColor: 'border-pink-500',
//       textColor: 'text-pink-800',
//       highlightColor: 'text-pink-700'
//     },
//     {
//       gradient: 'from-green-50 to-emerald-50',
//       iconGradient: 'teal-gradient',
//       icon: 'fas fa-comment-dots',
//       title: 'Expression Without Judgment',
//       description: 'Blindfolded sharing reduces projection; people speak openly without visible faces.',
//       highlight: 'Anonymity lowers shame.',
//       borderColor: 'border-green-500',
//       textColor: 'text-green-800',
//       highlightColor: 'text-green-700'
//     },
//     {
//       gradient: 'from-orange-50 to-amber-50',
//       iconGradient: 'bg-gradient-to-br from-orange-500 to-amber-500',
//       icon: 'fas fa-hand-holding-heart',
//       title: 'Practical Aftercare',
//       description: '90-day Light Map (our internal tool) + accountability — your transformation becomes a practice, not just a feeling.',
//       highlight: 'Sustainable change through structured follow-up.',
//       borderColor: 'border-orange-500',
//       textColor: 'text-orange-800',
//       highlightColor: 'text-orange-700'
//     },
//     {
//       gradient: 'from-indigo-50 to-purple-50',
//       iconGradient: 'bg-gradient-to-br from-indigo-500 to-purple-500',
//       icon: 'fas fa-leaf',
//       title: 'Holistic Integration',
//       description: 'Mind-body-spirit alignment through ancient wisdom and modern neuroscience integration.',
//       highlight: 'Whole-person transformation approach.',
//       borderColor: 'border-indigo-500',
//       textColor: 'text-indigo-800',
//       highlightColor: 'text-indigo-700'
//     }
//   ],

//   textColor: 'inherit',
//   backgroundColor: '#f9fafb'
// };

// async function seedFivePage() {
//   try {
//     // Clear existing data
//     await FivePage.deleteMany({});
//     console.log('Cleared existing FivePage data');

//     // Insert seed data
//     const result = await FivePage.create(seedData);
//     console.log('FivePage data seeded successfully:', result._id);

//     process.exit(0);
//   } catch (error) {
//     console.error('Error seeding FivePage data:', error);
//     process.exit(1);
//   }
// }

// seedFivePage();
