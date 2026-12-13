// Le decimos a Jest que simule el módulo ANTES de importarlo
jest.mock('../../api/axiosClient', () => ({
  get: jest.fn(),
  post: jest.fn(),
}));

import { getEventos, createEvento } from '../../api/eventosApi';
import axiosClient from '../../api/axiosClient';

describe('API eventos', () => {
  test('getEventos devuelve data', async () => {
    axiosClient.get.mockResolvedValue({ data: [{ id: 1, titulo: 'Test' }] });
    const res = await getEventos();
    expect(res).toHaveLength(1);
    expect(axiosClient.get).toHaveBeenCalledWith('/eventos');
  });

  test('createEvento hace post', async () => {
    axiosClient.post.mockResolvedValue({ data: { id: 2 } });
    const res = await createEvento({ titulo: 'Nuevo' });
    expect(res.id).toBe(2);
    expect(axiosClient.post).toHaveBeenCalled();
  });
});