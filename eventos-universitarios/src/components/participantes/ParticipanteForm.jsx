import { useState } from 'react';
import { Box, TextField, Button, MenuItem, Stack } from '@mui/material';
import { validarParticipante } from '../../utils/validators';

const INITIAL = { nombre: '', email: '', tipo: '', codigo: '' };

export default function ParticipanteForm({ onSubmit }) {
  const [form, setForm] = useState(INITIAL);
  const [errores, setErrores] = useState({});
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validarParticipante(form);
    setErrores(errs);
    if (Object.keys(errs).length === 0) { onSubmit(form); setForm(INITIAL); }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mb: 3 }}>
      <Stack spacing={2}>
        <TextField label="Nombre completo" name="nombre" value={form.nombre} onChange={handleChange} required fullWidth error={!!errores.nombre} helperText={errores.nombre} />
        <TextField label="Email" name="email" type="email" value={form.email} onChange={handleChange} required fullWidth error={!!errores.email} helperText={errores.email} />
        <TextField select label="Tipo" name="tipo" value={form.tipo} onChange={handleChange} required fullWidth error={!!errores.tipo} helperText={errores.tipo}>
          <MenuItem value="Estudiante">Estudiante</MenuItem>
          <MenuItem value="Docente">Docente</MenuItem>
          <MenuItem value="Externo">Externo</MenuItem>
        </TextField>
        <TextField label="Código" name="codigo" value={form.codigo} onChange={handleChange} fullWidth />
        <Button type="submit" variant="contained">Registrar</Button>
      </Stack>
    </Box>
  );
}