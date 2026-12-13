import { Grid } from '@mui/material';
import EventoCard from './EventoCard';
import EmptyState from '../common/EmptyState';

export default function EventoList({ eventos, onEliminar }) {
  if (!eventos.length) return <EmptyState mensaje="No se encontraron eventos" />;
  return (
    <Grid container spacing={2}>
  {eventos.map(ev => (
    <Grid size={{ xs: 12, sm: 6, md: 4 }} key={ev.id}>
      <EventoCard evento={ev} onEliminar={onEliminar} />
    </Grid>
  ))}
</Grid>
  );
}