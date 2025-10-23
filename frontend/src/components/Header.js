import React from 'react';
import { AppBar, Toolbar, Typography, Box, IconButton } from '@mui/material';
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep';

const Header = () => (
  <AppBar position="static" color="primary" elevation={3} sx={{ mb: 4 }}>
    <Toolbar>
      <IconButton edge="start" color="inherit" aria-label="logo" sx={{ mr: 2 }}>
        <DeleteSweepIcon fontSize="large" />
      </IconButton>
      <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: 700 }}>
        AI Garbage Collection Tracker
      </Typography>
      <Box>
        {/* Future: Add navigation links here */}
      </Box>
    </Toolbar>
  </AppBar>
);

export default Header;
