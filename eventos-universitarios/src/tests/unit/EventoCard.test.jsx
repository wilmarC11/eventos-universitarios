import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import EventoCard from '../../components/eventos/EventoCard';

const evento = { id: 1, titulo: 'Congreso IA', descripcion: 'desc', tipo: 'Conferencia', fecha: '2025-06-10', lugar: 'Auditorio', capacidad: 100 };

test('renderiza título, tipo y fecha', () => {
  render(<MemoryRouter><EventoCard evento={evento} /></MemoryRouter>);
  expect(screen.getByText('Congreso IA')).toBeInTheDocument();
  expect(screen.getByText('Conferencia')).toBeInTheDocument();
  expect(screen.getByText(/10\/06\/2025/)).toBeInTheDocument();
});