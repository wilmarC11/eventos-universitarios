import { Card, CardContent, CardActions, Typography, Button, Chip, Stack } from '@mui/material';
import { Link } from 'react-router-dom';
import { formatDate } from '../../utils/formatDate';

export default function EventoCard({ evento, onEliminar }) {
  return (
    <Card data-testid="evento-card">
      <CardContent>
        <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
          <Chip label={evento.tipo} color="primary" size="small" />
          <Chip label={`Capacidad: ${evento.capacidad}`} size="small" variant="outlined" />
        </Stack>
        <Typography variant="h6">{evento.titulo}</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>{evento.descripcion}</Typography>
        <Typography variant="body2"><strong>Fecha:</strong> {formatDate(evento.fecha)} {evento.hora || ''}</Typography>
        <Typography variant="body2"><strong>Lugar:</strong> {evento.lugar}</Typography>
      </CardContent>
      <CardActions>
        <Button size="small" component={Link} to={`/eventos/${evento.id}`}>Ver</Button>
        <Button size="small" component={Link} to={`/eventos/${evento.id}/editar`}>Editar</Button>
        <Button size="small" color="error" onClick={() => onEliminar?.(evento.id)}>Eliminar</Button>
      </CardActions>
    </Card>
  );
}