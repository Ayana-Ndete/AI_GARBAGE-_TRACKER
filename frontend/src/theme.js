import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#388e3c', // Green
    },
    secondary: {
      main: '#f5f5dc', // Beige
    },
    background: {
      default: '#fff', // White
      paper: '#f5f5dc', // Beige
    },
  },
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
  },
});

export default theme;
