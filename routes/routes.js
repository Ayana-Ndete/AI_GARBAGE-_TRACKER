const express = require('express');
const router = express.Router();

// In-memory array to store waste collection routes
let wasteRoutes = [
  {
    id: 'ROUTE-001',
    areaName: 'Sector 1',
    assignedTruckId: 'TRK-001',
    expectedStart: '2025-10-23T08:00:00Z',
    expectedEnd: '2025-10-23T12:00:00Z',
    status: 'Scheduled'
  }
];

// GET /api/routes — return all routes
router.get('/', (req, res) => {
  res.json(wasteRoutes);
});

// POST /api/routes — add a new route
router.post('/', (req, res) => {
  const { areaName, assignedTruckId, expectedStart, expectedEnd, status } = req.body;
  const newRoute = {
    id: `ROUTE-${wasteRoutes.length + 1}`,
    areaName,
    assignedTruckId,
    expectedStart,
    expectedEnd,
    status
  };
  wasteRoutes.push(newRoute);
  res.status(201).json(newRoute);
});

module.exports = router;
