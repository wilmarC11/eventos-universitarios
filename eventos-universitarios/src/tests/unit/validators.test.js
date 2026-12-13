import { validarEvento, validarParticipante } from '../../utils/validators';
test('evento inválido devuelve errores', () => {
  expect(Object.keys(validarEvento({ titulo: 'ab' })).length).toBeGreaterThan(0);
});
test('evento válido no tiene errores', () => {
  const errs = validarEvento({ titulo: 'Congreso IA', fecha: '2025-06-10', tipo: 'Conferencia', capacidad: 100 });
  expect(Object.keys(errs).length).toBe(0);
});
test('email inválido', () => {
  expect(validarParticipante({ nombre: 'Ana', email: 'no-email', tipo: 'Estudiante' }).email).toBeDefined();
});