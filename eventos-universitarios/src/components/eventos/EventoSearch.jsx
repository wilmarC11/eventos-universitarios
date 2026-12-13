import { TextField, Stack, MenuItem } from '@mui/material';

export default function EventoSearch({ busqueda, setBusqueda, tipo, setTipo }) {
  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ my: 2 }}>
      <TextField fullWidth label="Buscar por título o lugar" value={busqueda} onChange={e => setBusqueda(e.target.value)} slotProps={{ htmlInput: { 'aria-label': 'buscar eventos' } }} />
      <TextField select label="Tipo" value={tipo} onChange={e => setTipo(e.target.value)} sx={{ minWidth: 180 }}>
        <MenuItem value="">Todos</MenuItem>
        <MenuItem value="Conferencia">Conferencia</MenuItem>
        <MenuItem value="Taller">Taller</MenuItem>
        <MenuItem value="Seminario">Seminario</MenuItem>
      </TextField>
    </Stack>
  );
}