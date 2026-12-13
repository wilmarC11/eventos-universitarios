import { Table, TableHead, TableRow, TableCell, TableBody, Button } from '@mui/material';
export default function ParticipanteTable({ participantes, onEliminar }) {
  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>Nombre</TableCell><TableCell>Email</TableCell><TableCell>Tipo</TableCell><TableCell>Código</TableCell><TableCell>Acciones</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {participantes.map(p => (
          <TableRow key={p.id}>
            <TableCell>{p.nombre}</TableCell><TableCell>{p.email}</TableCell><TableCell>{p.tipo}</TableCell><TableCell>{p.codigo}</TableCell>
            <TableCell><Button color="error" size="small" onClick={() => onEliminar(p.id)}>Eliminar</Button></TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}