import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Container, Typography, Alert } from '@mui/material';
import EventoForm from '../components/eventos/EventoForm';
import Loader from '../components/common/Loader';
import { createEvento, getEventoById, updateEvento } from '../api/eventosApi';

export default function EventoFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(!!id);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    (async () => {
      try { setData(await getEventoById(id)); }
      catch (e) { setError(e.message); }
      finally { setLoading(false); }
    })();
  }, [id]);

  const handleSubmit = async (form) => {
    try {
      if (id) await updateEvento(id, form);
      else await createEvento(form);
      navigate('/eventos');
    } catch (e) { setError(e.message); }
  };

  if (loading) return <Loader />;

  return (
    <Container maxWidth="md">
      <Typography variant="h4" sx={{ my: 2 }}>{id ? 'Editar evento' : 'Nuevo evento'}</Typography>
      {error && <Alert severity="error">{error}</Alert>}
      <EventoForm initialData={data || undefined} onSubmit={handleSubmit} onCancel={() => navigate('/eventos')} />
    </Container>
  );
}