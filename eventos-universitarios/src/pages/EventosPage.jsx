import { useState, useMemo } from 'react';
import { Container, Typography, Button, Alert, Stack } from '@mui/material';
import { Link } from 'react-router-dom';
import { useEventos } from '../hooks/useEventos';
import { useDebounce } from '../hooks/useDebounce';
import EventoList from '../components/eventos/EventoList';
import EventoSearch from '../components/eventos/EventoSearch';
import Loader from '../components/common/Loader';
import ConfirmDialog from '../components/common/ConfirmDialog';

export default function EventosPage() {
  const { eventos, loading, error, eliminar } = useEventos();
  const [busqueda, setBusqueda] = useState('');
  const [tipo, setTipo] = useState('');
  const [confirmId, setConfirmId] = useState(null);
  const debounced = useDebounce(busqueda);

  const filtrados = useMemo(() => eventos.filter(ev => {
    const matchTexto = ev.titulo.toLowerCase().includes(debounced.toLowerCase()) || ev.lugar?.toLowerCase().includes(debounced.toLowerCase());
    return matchTexto && (!tipo || ev.tipo === tipo);
  }), [eventos, debounced, tipo]);

  return (
    <Container maxWidth="lg">
      <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
        <Typography variant="h4" sx={{ my: 2 }}>Eventos</Typography>
        <Button variant="contained" component={Link} to="/eventos/nuevo">Nuevo evento</Button>
      </Stack>
      <EventoSearch busqueda={busqueda} setBusqueda={setBusqueda} tipo={tipo} setTipo={setTipo} />
      {loading && <Loader />}
      {error && <Alert severity="error">{error}</Alert>}
      {!loading && !error && <EventoList eventos={filtrados} onEliminar={setConfirmId} />}
      <ConfirmDialog open={confirmId !== null} onClose={() => setConfirmId(null)} onConfirm={async () => { await eliminar(confirmId); setConfirmId(null); }} titulo="Eliminar evento" mensaje="¿Estás seguro?" />
    </Container>
  );
}