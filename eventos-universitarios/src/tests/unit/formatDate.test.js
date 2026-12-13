import { formatDate } from '../../utils/formatDate';
test('formatea fecha ISO a dd/mm/yyyy', () => {
  expect(formatDate('2025-06-10')).toBe('10/06/2025');
});
test('retorna vacío si no hay fecha', () => {
  expect(formatDate('')).toBe('');
});