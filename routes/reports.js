const express = require('express');
const router = express.Router();

// In-memory array to store citizen reports
let reports = [
  {
    id: 'RPT-001',
    location: 'Sector 5',
    image: 'https://example.com/image1.jpg',
    description: 'Overflowing garbage bin near main road.',
    time: '2025-10-23T09:45:00Z',
    status: 'Pending'
  }
];

// GET /api/reports — return all reports
router.get('/', (req, res) => {
  res.json(reports);
});

// POST /api/reports — add a new report
router.post('/', (req, res) => {
  const { location, image, description, time } = req.body;
  const newReport = {
    id: `RPT-${reports.length + 1}`,
    location,
    image,
    description,
    time,
    status: 'Pending'
  };
  reports.push(newReport);
  res.status(201).json(newReport);
});

module.exports = router;
