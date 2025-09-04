import { Navigate, Outlet, Link } from 'react-router-dom';
import { useAuth } from '../hooks';
import { Layout } from '../components';
import { Box } from '@mui/material';

export const PrivateLayout = () => {
  const { token } = useAuth();

  if (!token) {
    return <Navigate to="/login" />;
  }

  return (
    <Layout>
      {/* Menú adicional (Usuarios) */}
      <Box sx={{ mb: 2 }}>
        <Link to="/perfil">Perfil</Link> |{' '}
        <Link to="/tasks">Tareas</Link> |{' '}
        <Link to="/usuarios">Usuarios</Link>
      </Box>

      <Outlet />
    </Layout>
  );
};
