import React, { useState } from 'react';
import { Container, TextField, Button, Typography, CircularProgress, Box, Paper, Stack } from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import backgroundImage from '../assets/TICKET.jpg'; // Import the background image

function AddTickets() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5080/api/tickets/add', data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      navigate('/matches');
    } catch (error) {
      console.error('Error adding ticket:', error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        color: 'white',
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
        },
      }}
    >
      <Container sx={{ position: 'relative', zIndex: 1, maxWidth: '400px' }}>
        <Paper sx={{ padding: '40px', backgroundColor: 'white', borderRadius: '8px' }}>
          <Typography variant="h4" align="center" gutterBottom sx={{ fontFamily: 'Arial, sans-serif', fontWeight: 'bold' }}>
            Add Tickets
          </Typography>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={2}>
              <TextField
                label="Match Name"
                fullWidth
                {...register("matchName", { required: "Match Name is required" })}
                error={!!errors.matchName}
                helperText={errors.matchName?.message}
              />

              <TextField
                label="Match Description"
                fullWidth
                {...register("matchDescription", { required: "Match Description is required" })}
                error={!!errors.matchDescription}
                helperText={errors.matchDescription?.message}
              />

              <TextField
                label="Match Date"
                type="datetime-local"
                fullWidth
                InputLabelProps={{ shrink: true }}
                {...register("matchDate", { required: "Match Date is required" })}
                error={!!errors.matchDate}
                helperText={errors.matchDate?.message}
              />

              <TextField
                label="Match Image URL"
                fullWidth
                {...register("matchImageUrl", { required: "Match Image URL is required" })}
                error={!!errors.matchImageUrl}
                helperText={errors.matchImageUrl?.message}
              />

              <TextField
                label="Ticket Count"
                type="number"
                fullWidth
                {...register("ticketCount", { 
                  required: "Ticket Count is required",
                  min: { value: 1, message: "Ticket Count must be at least 1" }
                })}
                error={!!errors.ticketCount}
                helperText={errors.ticketCount?.message}
              />

              <Button
                type="submit"
                variant="contained"
                fullWidth
                disabled={loading}
                sx={{ padding: '10px 0', fontFamily: 'Arial, sans-serif', fontWeight: 'bold' }}
              >
                {loading ? <CircularProgress size={24} color="inherit" /> : "Add Ticket"}
              </Button>
            </Stack>
          </form>
        </Paper>
      </Container>
    </Box>
  );
}

export default AddTickets;
