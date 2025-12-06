const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 4000;
const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/createyourownlights';

// connect to Mongo
mongoose
  .connect(mongoUri, { autoIndex: true })
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/experience', require('./routes/experience'));
app.use('/api/secondpage', require('./routes/secondpage'));
app.use('/api/fivepage', require('./routes/fivepage'));
app.use('/api/thirdpage', require('./routes/thirdpage'));
app.use('/api/sixpage', require('./routes/sixpage'));
app.use('/api/sevenpage', require('./routes/sevenpage'));
app.use('/api/eightpage', require('./routes/eightpage'));
app.use('/api/ninepage', require('./routes/ninepage'));
app.use('/api/faqpage', require('./routes/faqpage'));
app.use('/api/footer', require('./routes/footer'));
app.use('/api/stickybar', require('./routes/stickybar'));

app.get('/', (req, res) => res.json({ ok: true, message: 'Backend running' }));

app.listen(port, () => console.log(`Server listening on port ${port}`));
