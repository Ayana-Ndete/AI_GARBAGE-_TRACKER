import React from 'react';
import { Card, CardContent, Typography, List, ListItem, ListItemText } from '@mui/material';

const dummyAlerts = [
  { id: 1, truckId: 'TRK-001', type: 'Deviation', location: 'Sector 12', time: '2025-10-23T09:30:00Z', status: 'Unresolved' },
  { id: 2, truckId: 'TRK-002', type: 'Missed Pickup', location: 'Sector 7', time: '2025-10-23T10:15:00Z', status: 'Resolved' }
];

const AlertsDashboard = () => {
  return (
    <Card sx={{ mb: 2, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 2 }}>
      <CardContent>
        <Typography variant="h5" color="primary" gutterBottom>AI Alerts Dashboard</Typography>
        <List>
          {dummyAlerts.map(alert => (
            <ListItem key={alert.id} divider sx={{ bgcolor: alert.status === 'Unresolved' ? '#fffde7' : '#e8f5e9', borderRadius: 1, mb: 1 }}>
              <ListItemText
                primary={<span style={{ color: alert.status === 'Unresolved' ? '#388e3c' : '#6d4c41', fontWeight: 'bold' }}>{`${alert.type} - ${alert.status}`}</span>}
                secondary={`Truck: ${alert.truckId}, Location: ${alert.location}, Time: ${alert.time}`}
              />
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
};

export default AlertsDashboard;
