

import React from 'react';
import { Container, Box, Grid } from '@mui/material';
import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from './theme';
import Header from './components/Header';
import TruckMap from './components/TruckMap';
import AlertsDashboard from './components/AlertsDashboard';
import CitizenReportForm from './components/CitizenReportForm';
import RouteDashboard from './components/RouteDashboard';


function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Header />
      <Container maxWidth="md" sx={{ py: 4, bgcolor: 'background.default', minHeight: '100vh', borderRadius: 3, boxShadow: 3 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <TruckMap />
          </Grid>
          <Grid item xs={12} md={6}>
            <AlertsDashboard />
          </Grid>
          <Grid item xs={12} md={6}>
            <CitizenReportForm />
          </Grid>
          <Grid item xs={12} md={6}>
            <RouteDashboard />
          </Grid>
        </Grid>
      </Container>
    </ThemeProvider>
  );
}

export default App;
