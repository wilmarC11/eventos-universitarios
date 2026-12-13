import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button } from '@mui/material';
export default function ConfirmDialog({ open, onClose, onConfirm, titulo = 'Confirmar', mensaje = '¿Seguro?' }) {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{titulo}</DialogTitle>
      <DialogContent><DialogContentText>{mensaje}</DialogContentText></DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button color="error" onClick={onConfirm}>Confirmar</Button>
      </DialogActions>
    </Dialog>
  );
}