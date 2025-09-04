import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LoginPage, NotFoundPage, UserPage } from '../pages/public';
import { PublicRoute } from './PublicRouter';
import { PrivateLayout } from '../layouts/PrivateLayout';
import { PerfilPage, TasksPage } from '../pages/private';

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas públicas */}
        <Route element={<PublicRoute />}>
          <Route path="/" element={<Navigate to="./login" />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/userRegister" element={<UserPage />} />
        </Route>

        {/* Rutas privadas */}
        <Route element={<PrivateLayout />}>
          <Route path="/perfil" element={<PerfilPage />} />
          <Route path="/tasks" element={<TasksPage />} />
          <Route path="/usuarios" element={<UserPage />} /> {/* 👉 Nuevo */}
        </Route>

        {/* Not found */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
};
