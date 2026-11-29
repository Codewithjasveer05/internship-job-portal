const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema(
  {
    // Reference to the opportunity the user applied for
    opportunity: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Opportunity',
      required: true,
    },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    coverLetter: { type: String, default: '' },
    resume: { type: String, default: '' }, // stored file name of the uploaded resume
  },
  { timestamps: true }
);

module.exports = mongoose.model('Application', applicationSchema);