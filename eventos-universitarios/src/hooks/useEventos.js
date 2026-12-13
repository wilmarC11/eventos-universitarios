import { useState, useEffect, useCallback } from 'react';
import { getEventos, deleteEvento } from '../api/eventosApi';

export function useEventos() {
  const [eventos, setEventos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const cargar = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      setEventos(await getEventos());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { cargar(); }, [cargar]);

  const eliminar = async (id) => {
    await deleteEvento(id);
    setEventos(prev => prev.filter(ev => ev.id !== id));
  };

  return { eventos, loading, error, recargar: cargar, eliminar };
}