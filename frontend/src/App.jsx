import { Route, Routes } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import AdminLayout from './components/layout/AdminLayout';
import ProtectedRoute from './components/routing/ProtectedRoute';
import AdminRoute from './components/routing/AdminRoute';
import GuestRoute from './components/routing/GuestRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import BookService from './pages/BookService';
import MyBookings from './pages/MyBookings';
import NotFound from './pages/NotFound';
import Dashboard from './pages/admin/Dashboard';
import ManageServices from './pages/admin/ManageServices';
import ManageBookings from './pages/admin/ManageBookings';
export default function App() {
  return <>
      <div className="mesh-bg" aria-hidden />
      <div className="grid-overlay" aria-hidden />

      <Routes>
        
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />

          <Route element={<GuestRoute />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          <Route element={<ProtectedRoute roles={['customer']} />}>
            <Route path="/book/:id" element={<BookService />} />
            <Route path="/my-bookings" element={<MyBookings />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>

        
        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="services" element={<ManageServices />} />
            <Route path="bookings" element={<ManageBookings />} />
          </Route>
        </Route>
      </Routes>
    </>;
}
