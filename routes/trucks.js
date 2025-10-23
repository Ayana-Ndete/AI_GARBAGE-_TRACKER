const express = require('express');
const router = express.Router();

let trucks = [
  { id: 'TRK-001', lat: -1.286389, lng: 36.817223, status: 'active' },
  { id: 'TRK-002', lat: -1.289999, lng: 36.819999, status: 'idle' },
];

router.get('/', (req, res) => {
  res.json(trucks);
});

module.exports = router;
