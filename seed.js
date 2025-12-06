// const mongoose = require('mongoose');
// const dotenv = require('dotenv');
// const Experience = require('./models/Experience');

// dotenv.config();
// const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/createyourownlights';

// const sample = {
//   exprienceHeading: "PUNE'S EXCLUSIVE BLINDFOLD EXPERIENCE",
//   mainHeading: 'When You Stop Looking Outside, You Start Seeing Within',
//   subHeading: "Pune's first in-house blindfold experience that reconnects you with yourself in a completely new way.",

//   featuresHeadingTitle: "What You're Really Running From",
//   features: [
//     { icon: 'fas fa-mask', title: 'The Performance Exhaustion', description: "Tired of pretending you're fine when you're falling apart inside?" },
//     { icon: 'fas fa-random', title: 'Comparison Paralysis', description: "Watching others live their dreams while you're stuck in your fears?" },
//     { icon: 'fas fa-search', title: 'The Endless Search', description: "Seeking answers everywhere except the one place they actually exist?" }
//   ],

//   descriptionHeadingTitle: 'The Blindfold Breakthrough',
//   descriptionTitlePassage: 'Sensory journey to your inner world',
//   descriptionPassage: 'When eyes close, the world first feels overwhelming — then the right questions emerge. What we hide daily comes into the spotlight.',
//   descriptionText: "This isn't a self-help talk; it's a sensorial rewire — we temporarily alter your senses to reconnect you with your true feelings.",
//     // theme colors for experience page
//     textColor: '#111827',
//     backgroundColor: '#ffffff',

//   runningFrom: [
//     { icon: 'fas fa-shield-alt', title: 'Safe Space', description: 'Completely confidential and judgment-free environment.' },
//     { icon: 'fas fa-users', title: 'Small Groups', description: 'Intimate setting for personalized attention.' },
//     { icon: 'fas fa-gem', title: 'Life-Changing', description: 'Transformative experience in just one session.' }
//   ]
// };

// async function run() {
//   try {
//     await mongoose.connect(mongoUri, { autoIndex: true });
//     console.log('Connected to', mongoUri);

//     // clear existing documents and insert one sample
//     await Experience.deleteMany({});
//     const created = await Experience.create(sample);
//     console.log('Seed inserted with id:', created._id.toString());
//     // seed second page content
//     const SecondPage = require('./models/SecondPage');
//     const secondSample = {
//       headerLabel: 'BRUTAL HONESTY',
//       mainHeading: 'The Truth Nobody\nTalks About',
//       subHeading: 'Real struggles. Real pain. No sugar-coating.',
//       painPoints: [
//         { icon: 'fas fa-money-bill-wave', title: 'Money comes, but peace doesn\'t.', description: 'A month of work ends in 2 days — then repeat. The cycle never stops.' },
//         { icon: 'fas fa-heart-crack', title: 'No one understands after a breakup.', description: 'No friend or family to truly open up to.' },
//         { icon: 'fas fa-mobile-screen', title: 'Comparison trap & mental overload.', description: 'Social media makes you feel lesser every day.' },
//         { icon: 'fas fa-brain', title: 'No real solution that works on your nervous system.', description: 'No structured, hands-on, offline program that works directly on your nervous system.' }
//       ],
//       // colors for the second page
//       textColor: '#ffffff',
//       backgroundColor: '#3b1e67'
//     };
//     await SecondPage.deleteMany({});
//     const s = await SecondPage.create(secondSample);
//     console.log('Second page seed inserted with id:', s._id.toString());
//     process.exit(0);
//   } catch (err) {
//     console.error('Seeding failed', err);
//     process.exit(1);
//   }
// }

// run();
