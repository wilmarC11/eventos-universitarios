import axiosClient from './axiosClient';

export const getEventos = () => axiosClient.get('/eventos').then(r => r.data);
export const getEventoById = (id) => axiosClient.get(`/eventos/${id}`).then(r => r.data);
export const createEvento = (body) => axiosClient.post('/eventos', body).then(r => r.data);
export const updateEvento = (id, body) => axiosClient.put(`/eventos/${id}`, body).then(r => r.data);
export const deleteEvento = (id) => axiosClient.delete(`/eventos/${id}`);
export const getInscripcionesPorEvento = (eventoId) => axiosClient.get(`/inscripciones?eventoId=${eventoId}`).then(r => r.data);
export const inscribirParticipante = (eventoId, participanteId) =>
  axiosClient.post('/inscripciones', {
    eventoId: Number(eventoId),
    participanteId: Number(participanteId),
    fechaInscripcion: new Date().toISOString().split('T')[0],
  }).then(r => r.data);