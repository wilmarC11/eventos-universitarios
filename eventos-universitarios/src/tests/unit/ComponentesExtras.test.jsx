import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import ParticipanteForm from '../../components/participantes/ParticipanteForm';

describe('Componentes Extras', () => {
  test('renderiza Loader', () => {
    render(<Loader />);
    expect(document.querySelector('.MuiCircularProgress-root')).toBeInTheDocument();
  });

  test('renderiza EmptyState con mensaje', () => {
    render(<EmptyState mensaje="Sin datos" />);
    expect(screen.getByText('Sin datos')).toBeInTheDocument();
  });

  test('renderiza Navbar y Footer', () => {
    render(<MemoryRouter><Navbar /></MemoryRouter>);
    expect(screen.getByText('Eventos Universitarios')).toBeInTheDocument();
    render(<Footer />);
    expect(screen.getByText(/Universidad Continental/i)).toBeInTheDocument();
  });

  test('ParticipanteForm llama a onSubmit si es válido', () => {
    const mockSubmit = jest.fn();
    render(<ParticipanteForm onSubmit={mockSubmit} />);
    
    // Llenamos los campos de texto normales
    fireEvent.change(screen.getByLabelText(/Nombre completo/i), { target: { value: 'Ana Torres' } });
    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'ana@test.com' } });
    
    // Para el select de Material UI, disparamos el evento de una forma especial
    const selectTipo = screen.getByLabelText(/Tipo/i);
    fireEvent.mouseDown(selectTipo);
    
    // Como el select de MUI abre un menú flotante, seleccionamos la opción
    const opcionEstudiante = screen.getByRole('option', { name: 'Estudiante' });
    fireEvent.click(opcionEstudiante);

    // Hacemos clic en Registrar
    fireEvent.click(screen.getByText('Registrar'));

    // Verificamos que se haya llamado
    expect(mockSubmit).toHaveBeenCalledTimes(1);
  });
});