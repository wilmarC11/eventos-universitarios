import { useState, useEffect, useCallback } from 'react';
import { getParticipantes } from '../api/participantesApi';

export function useParticipantes() {
  const [participantes, setParticipantes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const cargar = useCallback(async () => {
    try {
      setLoading(true);
      setParticipantes(await getParticipantes());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { cargar(); }, [cargar]);

  return { participantes, loading, error, recargar: cargar };
}