const mongoose = require("mongoose");

const thirdPageSchema = new mongoose.Schema({
  exprienceHeading: {
    type: String,
    default: "PUNE'S EXCLUSIVE BLINDFOLD EXPERIENCE e",
  },
  mainHeading: {
    type: String,
    default: "When You Stop Looking Outside, You Start Seeing Within",
  },
  subHeading: {
    type: String,
    default:
      "Pune's first in-house blindfold experience that reconnects you with yourself in a completely new way.",
  },

  featuresBackgroundColor: { type: String, default: "#ffffff" },
  featuresBorderColor: { type: String, default: "#ffffff" },
  featuresTextColor: { type: String, default: "black" },

  featuresHeadingTitle: {
    type: String,
    default: "What You're Really Running From",
  },
  features: [
    {
      icon: String,
      title: String,
      description: String,
    },
  ],

  descriptionHeadingTitle: {
    type: String,
    default: "The Blindfold Breakthrough",
  },
  descriptionTitlePassage: {
    type: String,
    default: "When eyes close, the world first feels overwhelming",
  },
  descriptionPassage: {
    type: String,
    default:
      "— then the right questions emerge. What we hide daily comes into the spotlight.",
  },
  descriptionText: {
    type: String,
    default:
      "This isn't a self-help talk; it's a sensorial rewire — we temporarily alter your senses to reconnect you with your true feelings.",
  },
  descriptionTitlePassageColor: { type: String, default: "purple" },
  descriptionBackgroundColor: { type: String, default: "#ffffff" },
  descriptionBorderColor: { type: String, default: "#ffffff" },
  descriptionTextColor: { type: String, default: "black" },

  runningBackgroundColor: { type: String, default: "#ffffff" },
  runningBorderColor: { type: String, default: "#ffffff" },
  runningTextColor: { type: String, default: "black" },

  runningIconBackgroundColor: { type: String, default: "purple" },
  runningIconBorderColor: { type: String, default: "#ffffff" },
  runningIconTextColor: { type: String, default: "black" },

  runningFrom: [
    {
      icon: String,
      title: String,
      description: String,
    },
  ],

  textColor: String,
  backgroundColor: String,
});

module.exports = mongoose.model("ThirdPage", thirdPageSchema);
