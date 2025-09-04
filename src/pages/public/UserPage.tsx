import {
  Box,
  Button,
  CircularProgress,
  Container,
  Paper,
  Typography,
  TextField,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TablePagination,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
  InputAdornment,
} from '@mui/material';
import { Visibility, VisibilityOff, Edit, Delete, ToggleOn, ToggleOff, Add } from '@mui/icons-material';
import { useEffect, useState } from 'react';
import { userService, User } from '../../lib/userService';
import { useAlert } from '../../hooks';

export const UserPage = () => {
  const { showAlert } = useAlert();

  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);

  // filtros
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // modal crear/editar
  const [open, setOpen] = useState(false);
  const [editUser, setEditUser] = useState<User | null>(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await userService.getUsers({
        search,
        status,
        page: page + 1,
        limit: rowsPerPage,
      });
      setUsers(res.users ?? res); // depende del backend
    } catch (err: any) {
      showAlert(err.message || 'Error al cargar usuarios', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [search, status, page, rowsPerPage]);

  const handleSave = async () => {
    try {
      if (password !== confirmPassword) {
        showAlert('Las contraseñas no coinciden', 'error');
        return;
      }
      if (editUser) {
        await userService.updateUser(editUser._id, { username, password });
        showAlert('Usuario actualizado', 'success');
      } else {
        await userService.createUser({ username, password });
        showAlert('Usuario creado', 'success');
      }
      setOpen(false);
      fetchUsers();
    } catch (err: any) {
      showAlert(err.message || 'Error al guardar usuario', 'error');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Seguro de eliminar este usuario?')) return;
    try {
      await userService.deleteUser(id);
      showAlert('Usuario eliminado', 'success');
      fetchUsers();
    } catch (err: any) {
      showAlert(err.message || 'Error al eliminar usuario', 'error');
    }
  };

  const handleToggle = async (id: string) => {
    try {
      await userService.toggleUserStatus(id);
      showAlert('Estado actualizado', 'success');
      fetchUsers();
    } catch (err: any) {
      showAlert(err.message || 'Error al actualizar estado', 'error');
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Usuarios
        </Typography>

        {/* filtros */}
        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
          <TextField
            label="Buscar por nombre"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            size="small"
          />
          <TextField
            select
            label="Estado"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            size="small"
            sx={{ width: 150 }}
          >
            <MenuItem value="">Todos</MenuItem>
            <MenuItem value="active">Activo</MenuItem>
            <MenuItem value="inactive">Inactivo</MenuItem>
          </TextField>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => {
              setEditUser(null);
              setUsername('');
              setPassword('');
              setConfirmPassword('');
              setOpen(true);
            }}
          >
            Nuevo Usuario
          </Button>
        </Box>

        {/* tabla */}
        {loading ? (
          <CircularProgress />
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Usuario</TableCell>
                <TableCell>Estado</TableCell>
                <TableCell>Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((u) => (
                <TableRow key={u._id}>
                  <TableCell>{u.username}</TableCell>
                  <TableCell>{u.status}</TableCell>
                  <TableCell>
                    <IconButton
                      onClick={() => {
                        setEditUser(u);
                        setUsername(u.username);
                        setPassword('');
                        setConfirmPassword('');
                        setOpen(true);
                      }}
                    >
                      <Edit />
                    </IconButton>
                    <IconButton onClick={() => handleToggle(u._id)}>
                      {u.status === 'active' ? <ToggleOn /> : <ToggleOff />}
                    </IconButton>
                    <IconButton onClick={() => handleDelete(u._id)}>
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        <TablePagination
          component="div"
          count={50} // si backend no manda total, poner fijo o ajustar
          page={page}
          onPageChange={(_, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
        />
      </Paper>

      {/* modal crear/editar */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth>
        <DialogTitle>
          {editUser ? 'Editar Usuario' : 'Nuevo Usuario'}
        </DialogTitle>
        <DialogContent>
          <TextField
            margin="normal"
            fullWidth
            label="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <TextField
            margin="normal"
            fullWidth
            label="Password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword((p) => !p)}>
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          <TextField
            margin="normal"
            fullWidth
            label="Confirmar Password"
            type={showConfirmPassword ? 'text' : 'password'}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowConfirmPassword((p) => !p)}
                  >
                    {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancelar</Button>
          <Button onClick={handleSave} variant="contained">
            Guardar
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};
