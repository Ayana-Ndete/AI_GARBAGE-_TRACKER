const express = require('express');
const router = express.Router();

// Temporary dummy alerts data
let alerts = [
  {
    id: 'ALRT-001',
    truckId: 'TRK-001',
    type: 'Route Deviation',
    location: '-1.285, 36.820',
    time: '2025-10-23T10:30:00Z',
    status: 'Unresolved'
  }
];

// GET all alerts
router.get('/', (req, res) => {
  res.json(alerts);
});

// (Optional now, useful later) POST new alert
router.post('/', (req, res) => {
  const newAlert = req.body;
  alerts.push({ id: `ALRT-${alerts.length+1}`, ...newAlert });
  res.status(201).json({ message: 'Alert added', alert: newAlert });
});

module.exports = router;
