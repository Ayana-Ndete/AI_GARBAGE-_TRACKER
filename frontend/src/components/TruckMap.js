import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';

const TruckMap = () => {
  // Placeholder for map and truck data
  return (
    <Card sx={{ mb: 2, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 2 }}>
      <CardContent>
        <Typography variant="h5" color="primary" gutterBottom>Live Truck Map</Typography>
        <Box sx={{ height: 180, bgcolor: '#e8f5e9', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            Map visualization of garbage trucks will appear here.
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default TruckMap;
