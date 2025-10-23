import React, { useState } from 'react';
import { Card, CardContent, Typography, TextField, Button, Box } from '@mui/material';

const CitizenReportForm = () => {
  const [form, setForm] = useState({ location: '', image: '', description: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // Here you would POST to /api/reports
  };

  return (
    <Card sx={{ mb: 2, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 2 }}>
      <CardContent>
        <Typography variant="h5" color="primary" gutterBottom>Citizen Report Form</Typography>
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
          <TextField
            label="Location"
            name="location"
            value={form.location}
            onChange={handleChange}
            fullWidth
            margin="normal"
            required
            sx={{ bgcolor: '#e8f5e9', borderRadius: 1 }}
          />
          <TextField
            label="Image URL"
            name="image"
            value={form.image}
            onChange={handleChange}
            fullWidth
            margin="normal"
            sx={{ bgcolor: '#fffde7', borderRadius: 1 }}
          />
          <TextField
            label="Description"
            name="description"
            value={form.description}
            onChange={handleChange}
            fullWidth
            margin="normal"
            multiline
            rows={3}
            required
            sx={{ bgcolor: '#fff', borderRadius: 1 }}
          />
          <Button type="submit" variant="contained" color="primary" sx={{ mt: 2, bgcolor: 'primary.main' }}>
            Submit Report
          </Button>
        </Box>
        {submitted && (
          <Typography color="success.main" sx={{ mt: 2 }}>
            Report submitted! (Demo only)
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default CitizenReportForm;
