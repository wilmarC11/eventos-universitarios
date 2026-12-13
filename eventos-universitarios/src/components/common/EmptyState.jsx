import { Box, Typography } from '@mui/material';
export default function EmptyState({ mensaje = 'No hay datos' }) {
  return <Box sx={{ textAlign: 'center', py: 6 }}><Typography variant="h6" color="text.secondary">{mensaje}</Typography></Box>;
}