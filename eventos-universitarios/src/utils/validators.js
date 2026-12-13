export function validarEvento(ev) {
  const e = {};
  if (!ev.titulo || ev.titulo.trim().length < 3) e.titulo = 'Mínimo 3 caracteres';
  if (!ev.fecha) e.fecha = 'Fecha obligatoria';
  if (!ev.tipo) e.tipo = 'Tipo obligatorio';
  if (!ev.capacidad || Number(ev.capacidad) <= 0) e.capacidad = 'Capacidad > 0';
  return e;
}

export function validarParticipante(p) {
  const e = {};
  if (!p.nombre || p.nombre.trim().length < 3) e.nombre = 'Nombre obligatorio';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email || '')) e.email = 'Email inválido';
  if (!p.tipo) e.tipo = 'Tipo obligatorio';
  return e;
}