import { Container, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';
export default function NotFoundPage() {
  return (
    <Container sx={{ textAlign: 'center', py: 8 }}>
      <Typography variant="h2">404</Typography>
      <Typography variant="h6">Página no encontrada</Typography>
      <Button variant="contained" component={Link} to="/" sx={{ mt: 2 }}>Volver al inicio</Button>
    </Container>
  );
}