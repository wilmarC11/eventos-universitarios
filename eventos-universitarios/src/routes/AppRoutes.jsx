import { Routes, Route } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import EventosPage from '../pages/EventosPage';
import EventoDetallePage from '../pages/EventoDetallePage';
import EventoFormPage from '../pages/EventoFormPage';
import ParticipantesPage from '../pages/ParticipantesPage';
import NotFoundPage from '../pages/NotFoundPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/eventos" element={<EventosPage />} />
      <Route path="/eventos/nuevo" element={<EventoFormPage />} />
      <Route path="/eventos/:id" element={<EventoDetallePage />} />
      <Route path="/eventos/:id/editar" element={<EventoFormPage />} />
      <Route path="/participantes" element={<ParticipantesPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}