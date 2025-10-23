import React from 'react';
import { Card, CardContent, Typography, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';

const dummyRoutes = [
  { id: 'ROUTE-001', areaName: 'Sector 1', assignedTruckId: 'TRK-001', expectedStart: '2025-10-23T08:00:00Z', expectedEnd: '2025-10-23T12:00:00Z', status: 'Scheduled' }
];

const RouteDashboard = () => {
  return (
    <Card sx={{ mb: 2, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 2 }}>
      <CardContent>
        <Typography variant="h5" color="primary" gutterBottom>Route Tracking Dashboard</Typography>
        <Table sx={{ mt: 2, bgcolor: '#e8f5e9', borderRadius: 2 }}>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Area Name</TableCell>
              <TableCell>Assigned Truck</TableCell>
              <TableCell>Start</TableCell>
              <TableCell>End</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {dummyRoutes.map(route => (
              <TableRow key={route.id} sx={{ bgcolor: route.status === 'Scheduled' ? '#fffde7' : '#e8f5e9' }}>
                <TableCell>{route.id}</TableCell>
                <TableCell>{route.areaName}</TableCell>
                <TableCell>{route.assignedTruckId}</TableCell>
                <TableCell>{route.expectedStart}</TableCell>
                <TableCell>{route.expectedEnd}</TableCell>
                <TableCell>{route.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default RouteDashboard;
