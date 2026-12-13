import { useState } from 'react';
import { Container, Typography, Alert, Divider } from '@mui/material';
import { useParticipantes } from '../hooks/useParticipantes';
import ParticipanteForm from '../components/participantes/ParticipanteForm';
import ParticipanteTable from '../components/participantes/ParticipanteTable';
import Loader from '../components/common/Loader';
import { createParticipante, deleteParticipante } from '../api/participantesApi';

export default function ParticipantesPage() {
  const { participantes, loading, error, recargar } = useParticipantes();
  const [err, setErr] = useState(null);

  const crear = async (form) => {
    try { await createParticipante(form); recargar(); }
    catch (e) { setErr(e.message); }
  };

  const eliminar = async (id) => {
    try { await deleteParticipante(id); recargar(); }
    catch (e) { setErr(e.message); }
  };

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" sx={{ my: 2 }}>Participantes</Typography>
      {(error || err) && <Alert severity="error">{error || err}</Alert>}
      <ParticipanteForm onSubmit={crear} />
      <Divider sx={{ my: 3 }} />
      {loading ? <Loader /> : <ParticipanteTable participantes={participantes} onEliminar={eliminar} />}
    </Container>
  );
}