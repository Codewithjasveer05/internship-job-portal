const mongoose = require('mongoose');

// Schema = structure of one opportunity document in MongoDB
const opportunitySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    type: { type: String, enum: ['Internship', 'Job'], default: 'Internship' },
    domain: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    experience: { type: String, default: 'Fresher' },
    description: { type: String, required: true },
    applicationLink: { type: String, default: '' },
  },
  { timestamps: true } // adds createdAt and updatedAt automatically
);

module.exports = mongoose.model('Opportunity', opportunitySchema);