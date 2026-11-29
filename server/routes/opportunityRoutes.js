const express = require('express');
const router = express.Router();
const Opportunity = require('../models/Opportunity');
const Application = require('../models/Application');
const auth = require('../middleware/auth');

// GET /api/opportunities?search=react&domain=Web Development
// Public: list opportunities with search and domain filter
router.get('/', async (req, res) => {
  try {
    const { search, domain } = req.query;
    const query = {};

    if (search) {
      // escape special characters so the search text is safe in a regex
      const safe = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(safe, 'i'); // 'i' = case-insensitive
      query.$or = [{ title: regex }, { company: regex }, { location: regex }];
    }

    if (domain && domain !== 'All') {
      query.domain = domain;
    }

    const opportunities = await Opportunity.find(query).sort({ createdAt: -1 });
    res.json(opportunities);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/opportunities/domains -> list of unique domains (for filter dropdown)
// This must come BEFORE "/:id", otherwise "domains" would be treated as an id
router.get('/domains', async (req, res) => {
  try {
    const domains = await Opportunity.distinct('domain');
    res.json(domains.sort());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/opportunities/:id -> single opportunity details
router.get('/:id', async (req, res) => {
  try {
    const opportunity = await Opportunity.findById(req.params.id);
    if (!opportunity) return res.status(404).json({ message: 'Opportunity not found' });
    res.json(opportunity);
  } catch (err) {
    res.status(400).json({ message: 'Invalid opportunity id' });
  }
});

// POST /api/opportunities -> add opportunity (admin only)
router.post('/', auth, async (req, res) => {
  try {
    const opportunity = await Opportunity.create(req.body);
    res.status(201).json(opportunity);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT /api/opportunities/:id -> edit opportunity (admin only)
router.put('/:id', auth, async (req, res) => {
  try {
    const opportunity = await Opportunity.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!opportunity) return res.status(404).json({ message: 'Opportunity not found' });
    res.json(opportunity);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/opportunities/:id -> delete opportunity + its applications (admin only)
router.delete('/:id', auth, async (req, res) => {
  try {
    const opportunity = await Opportunity.findByIdAndDelete(req.params.id);
    if (!opportunity) return res.status(404).json({ message: 'Opportunity not found' });
    await Application.deleteMany({ opportunity: req.params.id });
    res.json({ message: 'Opportunity deleted successfully' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;