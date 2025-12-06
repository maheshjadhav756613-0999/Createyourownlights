const mongoose = require('mongoose');

const pointSchema = new mongoose.Schema({
  icon: String,
  title: String,
  description: String,
});

const secondPageSchema = new mongoose.Schema({
  headerLabel: String,
  mainHeading: String,
  subHeading: String,
  painPoints: [pointSchema],
  // optional color controls for this page
  textColor: String,
  backgroundColor: String,
});

module.exports = mongoose.model('SecondPage', secondPageSchema);
