import { render, screen, fireEvent } from '@testing-library/react';
import EventoForm from '../../components/eventos/EventoForm';

describe('EventoForm', () => {
  test('muestra error si el título es muy corto', () => {
    render(<EventoForm onSubmit={jest.fn()} onCancel={jest.fn()} />);
    
    // Escribimos un título inválido (menos de 3 letras)
    const inputTitulo = screen.getByLabelText(/Título/i);
    fireEvent.change(inputTitulo, { target: { value: 'ab' } });
    
    // Hacemos clic en Guardar
    fireEvent.click(screen.getByText('Guardar'));
    
    // Verificamos que aparezca el mensaje de error del validador
    expect(screen.getByText(/Mínimo 3 caracteres/i)).toBeInTheDocument();
  });
});