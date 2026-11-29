const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const router = express.Router();
const Application = require('../models/Application');
const Opportunity = require('../models/Opportunity');
const auth = require('../middleware/auth');

// Create the uploads folder if it doesn't exist
const uploadDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

// Multer config for resume upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) =>
    cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, '_')),
});

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2 MB
  fileFilter: (req, file, cb) => {
    const allowed = ['.pdf', '.doc', '.docx'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) cb(null, true);
    else cb(new Error('Only PDF, DOC or DOCX files are allowed'));
  },
});

// POST /api/applications -> submit application (public)
router.post('/', (req, res) => {
  upload.single('resume')(req, res, async (err) => {
    if (err) return res.status(400).json({ message: err.message });

    try {
      const { opportunity, name, email, phone, coverLetter } = req.body;

      if (!opportunity || !name || !email || !phone) {
        return res.status(400).json({ message: 'Please fill all required fields' });
      }

      const exists = await Opportunity.findById(opportunity);
      if (!exists) return res.status(404).json({ message: 'Opportunity not found' });

      const application = await Application.create({
        opportunity,
        name,
        email,
        phone,
        coverLetter,
        resume: req.file ? req.file.filename : '',
      });

      res.status(201).json({ message: 'Application submitted successfully', application });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });
});

// GET /api/applications -> view all applications (admin only)
router.get('/', auth, async (req, res) => {
  try {
    const applications = await Application.find()
      .populate('opportunity', 'title company')
      .sort({ createdAt: -1 });
    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;