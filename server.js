
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('AI Garbage Tracker Backend is running...');
});

//  endpoint for trucks
app.get('/api/trucks', (req, res) => {
  res.json([
    { id: 'TRK-001', lat: -1.286389, lng: 36.817223, status: 'active' },
    { id: 'TRK-002', lat: -1.289999, lng: 36.819999, status: 'idle' },
  ]);
});

// Import routes
const alertRoutes = require('./routes/alerts');
const reportRoutes = require('./routes/reports');
const routeRoutes = require('./routes/routes');
// Register routes
app.use('/api/alerts', alertRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/routes', routeRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
