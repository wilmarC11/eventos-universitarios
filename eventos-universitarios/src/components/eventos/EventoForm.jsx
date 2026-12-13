import { useState } from 'react';
import { Box, TextField, Button, MenuItem, Stack } from '@mui/material';
import { validarEvento } from '../../utils/validators';

const INITIAL = { titulo: '', descripcion: '', tipo: '', fecha: '', hora: '', lugar: '', capacidad: 0, ponente: '' };

export default function EventoForm({ initialData, onSubmit, onCancel }) {
  const [form, setForm] = useState(initialData || INITIAL);
  const [errores, setErrores] = useState({});
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validarEvento(form);
    setErrores(errs);
    if (Object.keys(errs).length === 0) onSubmit(form);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate sx={{ maxWidth: 600 }}>
      <Stack spacing={2}>
        <TextField label="Título" name="titulo" value={form.titulo} onChange={handleChange} required fullWidth error={!!errores.titulo} helperText={errores.titulo} />
        <TextField label="Descripción" name="descripcion" value={form.descripcion} onChange={handleChange} multiline rows={3} fullWidth />
        <TextField select label="Tipo" name="tipo" value={form.tipo} onChange={handleChange} required fullWidth error={!!errores.tipo} helperText={errores.tipo}>
          <MenuItem value="Conferencia">Conferencia</MenuItem>
          <MenuItem value="Taller">Taller</MenuItem>
          <MenuItem value="Seminario">Seminario</MenuItem>
        </TextField>
        <TextField 
  label="Fecha" 
  name="fecha" 
  type="date" 
  value={form.fecha} 
  onChange={handleChange} 
  slotProps={{ inputLabel: { shrink: true } }} 
  required 
  fullWidth 
  error={!!errores.fecha} 
  helperText={errores.fecha} 
/>
        <TextField 
  label="Hora" 
  name="hora" 
  type="time" 
  value={form.hora} 
  onChange={handleChange} 
  slotProps={{ inputLabel: { shrink: true } }} 
  fullWidth 
/>
        <TextField label="Lugar" name="lugar" value={form.lugar} onChange={handleChange} fullWidth />
        <TextField label="Capacidad" name="capacidad" type="number" value={form.capacidad} onChange={handleChange} required fullWidth error={!!errores.capacidad} helperText={errores.capacidad} />
        <TextField label="Ponente" name="ponente" value={form.ponente} onChange={handleChange} fullWidth />
        <Stack direction="row" spacing={2}>
          <Button type="submit" variant="contained">Guardar</Button>
          <Button variant="outlined" onClick={onCancel}>Cancelar</Button>
        </Stack>
      </Stack>
    </Box>
  );
}