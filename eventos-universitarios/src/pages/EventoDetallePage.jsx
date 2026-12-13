import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Typography, Chip, Stack, Divider, Alert, Button, MenuItem, TextField } from '@mui/material';
import Loader from '../components/common/Loader';
import { getEventoById, getInscripcionesPorEvento, inscribirParticipante } from '../api/eventosApi';
import { getParticipantes } from '../api/participantesApi';
import { formatDate } from '../utils/formatDate';

export default function EventoDetallePage() {
  const { id } = useParams();
  const [evento, setEvento] = useState(null);
  const [inscritos, setInscritos] = useState([]);
  const [participantes, setParticipantes] = useState([]);
  const [seleccionado, setSeleccionado] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const cargar = async () => {
    try {
      setLoading(true);
      const [ev, ins, parts] = await Promise.all([getEventoById(id), getInscripcionesPorEvento(id), getParticipantes()]);
      setEvento(ev);
      setInscritos(ins);
      setParticipantes(parts);
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };

  useEffect(() => { cargar(); }, [id]);

  const inscribir = async () => {
    if (!seleccionado) return;
    try {
      await inscribirParticipante(id, seleccionado);
      setSeleccionado('');
      cargar();
    } catch (e) { setError(e.message); }
  };

  if (loading) return <Loader />;
  if (error) return <Container><Alert severity="error">{error}</Alert></Container>;
  if (!evento) return null;

  const nombreParticipante = (pid) => participantes.find(p => p.id === pid)?.nombre || `ID ${pid}`;

  return (
    <Container maxWidth="md">
      <Typography variant="h4" sx={{ my: 2 }}>{evento.titulo}</Typography>
      <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
        <Chip label={evento.tipo} color="primary" />
        <Chip label={`Capacidad: ${evento.capacidad}`} variant="outlined" />
      </Stack>
      <Typography paragraph>{evento.descripcion}</Typography>
      <Typography><strong>Fecha:</strong> {formatDate(evento.fecha)} {evento.hora}</Typography>
      <Typography><strong>Lugar:</strong> {evento.lugar}</Typography>
      <Typography><strong>Ponente:</strong> {evento.ponente}</Typography>
      <Divider sx={{ my: 3 }} />
      <Typography variant="h6">Inscritos ({inscritos.length})</Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ my: 2 }}>
        <TextField select label="Seleccionar participante" value={seleccionado} onChange={e => setSeleccionado(e.target.value)} sx={{ minWidth: 250 }}>
          {participantes.map(p => <MenuItem key={p.id} value={p.id}>{p.nombre}</MenuItem>)}
        </TextField>
        <Button variant="contained" onClick={inscribir} disabled={!seleccionado}>Inscribir</Button>
      </Stack>
      {inscritos.length === 0 ? <Typography color="text.secondary">Aún no hay inscritos.</Typography> : (
        <ul>{inscritos.map(i => <li key={i.id}>{nombreParticipante(i.participanteId)}</li>)}</ul>
      )}
    </Container>
  );
}