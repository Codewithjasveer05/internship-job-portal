import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import OpportunityDetails from './pages/OpportunityDetails';
import ApplyForm from './pages/ApplyForm';
import Confirmation from './pages/Confirmation';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import OpportunityForm from './pages/OpportunityForm';
import Applications from './pages/Applications';

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          {/* User routes */}
          <Route path="/" element={<Home />} />
          <Route path="/opportunity/:id" element={<OpportunityDetails />} />
          <Route path="/apply/:id" element={<ApplyForm />} />
          <Route path="/confirmation" element={<Confirmation />} />

          {/* Admin routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/add" element={<ProtectedRoute><OpportunityForm /></ProtectedRoute>} />
          <Route path="/admin/edit/:id" element={<ProtectedRoute><OpportunityForm /></ProtectedRoute>} />
          <Route path="/admin/applications" element={<ProtectedRoute><Applications /></ProtectedRoute>} />

          <Route path="*" element={<h2 className="info">404 - Page not found</h2>} />
        </Routes>
      </main>
      <footer className="footer">© {new Date().getFullYear()} JobPortal · Internship Project</footer>
    </>
  );
}