import axiosClient from './axiosClient';

export const getParticipantes = () => axiosClient.get('/participantes').then(r => r.data);
export const createParticipante = (body) => axiosClient.post('/participantes', body).then(r => r.data);
export const deleteParticipante = (id) => axiosClient.delete(`/participantes/${id}`);