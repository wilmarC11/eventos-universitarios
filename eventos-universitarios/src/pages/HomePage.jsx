import { Container, Typography, Grid, Card, CardContent, Button } from '@mui/material';
import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <Container maxWidth="lg">
      <Typography variant="h3" gutterBottom sx={{ mt: 2 }}>Bienvenido al sistema de eventos</Typography>
      <Typography variant="body1" paragraph>Gestiona conferencias, talleres y seminarios de la universidad.</Typography>
      <Grid container spacing={2} sx={{ mt: 2 }}>
        <Grid item xs={12} md={6}>
          <Card><CardContent>
            <Typography variant="h5">Gestión de Eventos</Typography>
            <Typography variant="body2" paragraph>Registrar, visualizar, buscar, actualizar y eliminar eventos.</Typography>
            <Button variant="contained" component={Link} to="/eventos">Ir a Eventos</Button>
          </CardContent></Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card><CardContent>
            <Typography variant="h5">Gestión de Participantes</Typography>
            <Typography variant="body2" paragraph>Registrar participantes e inscribirlos.</Typography>
            <Button variant="contained" component={Link} to="/participantes">Ir a Participantes</Button>
          </CardContent></Card>
        </Grid>
      </Grid>
    </Container>
  );
}