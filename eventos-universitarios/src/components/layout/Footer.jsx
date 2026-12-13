import { Box, Typography } from '@mui/material';
export default function Footer() {
  return (
    <Box component="footer" sx={{ textAlign: 'center', py: 2, bgcolor: '#1e3a8a', color: '#fff' }}>
      <Typography variant="body2">© 2025 Universidad Continental – PA4</Typography>
    </Box>
  );
}