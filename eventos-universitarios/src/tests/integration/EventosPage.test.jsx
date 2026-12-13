import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import EventosPage from '../../pages/EventosPage';

// Simulamos el hook personalizado en lugar de la API directa
jest.mock('../../hooks/useEventos', () => ({
  useEventos: () => ({
    eventos: [
      { id: 1, titulo: 'Taller React', tipo: 'Taller', fecha: '2025-06-15', lugar: 'Laboratorio 3', capacidad: 30, descripcion: 'Aprende React' }
    ],
    loading: false,
    error: null,
    recargar: jest.fn(),
    eliminar: jest.fn()
  })
}));

// Simulamos useDebounce para que no haga timeouts
jest.mock('../../hooks/useDebounce', () => ({
  useDebounce: (val) => val
}));

describe('EventosPage Integration', () => {
  test('muestra los eventos que devuelve el hook', async () => {
    render(
      <MemoryRouter>
        <EventosPage />
      </MemoryRouter>
    );

    // findByText espera a que se renderice
    const tituloEvento = await screen.findByText('Taller React');
    expect(tituloEvento).toBeInTheDocument();
  });
});