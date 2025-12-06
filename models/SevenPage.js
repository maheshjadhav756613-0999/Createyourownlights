const mongoose = require('mongoose');
const { count } = require('./Experience');

const sevenPageSchema = new mongoose.Schema({
  mainHeading: { type: String, default: 'What You Get' },
  subHeading: { type: String, default: 'Immediate Benefits, Not Roadmaps' },
  noteTitle: { type: String, default: 'Direct Experience' },
  noteDescription: { type: String, default: 'These are immediate benefits you\'ll experience during and after the session, not future promises.' },
  
  coreBenifits:[
{   
      count: String,
      description: String,
}
  ],

  benefits: [
    {
      title: String,
      icon: String,
      description: String,
      gradient: String,
      borderColor: String,
      bgColor: String,
      iconColor: String,
      bgIconColor: String,
      fullWidth: { type: Boolean, default: false },
    },
  ],
     textColor: { type: String, default: 'white' },
  backgroundColor: { type: String, default: '#3B1E67' },
});

module.exports = mongoose.model('SevenPage', sevenPageSchema);
