const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema({
  exprienceHeading: { type: String },
  mainHeading: { type: String },
  subHeading: { type: String },

  featuresHeadingTitle: String,
  features: [
    {
      icon: String,
      title: String,
      description: String,
    },
  ],

  descriptionHeadingTitle: String,
  descriptionTitlePassage: String,
  descriptionPassage: String,
  descriptionText: String,
  // optional color controls for the page
  textColor: String,
  backgroundColor: String,

  runningFrom: [
    {
      icon: String,
      title: String,
      description: String,
    },
  ],
});

module.exports = mongoose.model('Experience', experienceSchema);
