import { useState } from 'react';
import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Vehicles from './pages/Vehicles';
import Services from './pages/Services';
import Technicians from './pages/Technicians';
import Payments from './pages/Payments';
import Report from './pages/Report';

function ProtectedRoute({ user, children }) {
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('garageUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  function handleLogin(loggedInUser) {
    setUser(loggedInUser);
    localStorage.setItem('garageUser', JSON.stringify(loggedInUser));
  }

  function handleLogout() {
    setUser(null);
    localStorage.removeItem('garageUser');
  }

  return (   
  <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        <header className="bg-blue-600 p-4 text-center text-xl font-bold text-white">
          XYZ Garage System
        </header>

        <main className="p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/dashboard" element={<ProtectedRoute user={user}><Dashboard user={user} onLogout={handleLogout} /></ProtectedRoute>} />
            <Route path="/vehicles" element={<ProtectedRoute user={user}><Vehicles /></ProtectedRoute>} />
            <Route path="/services" element={<ProtectedRoute user={user}><Services /></ProtectedRoute>} />
            <Route path="/technicians" element={<ProtectedRoute user={user}><Technicians /></ProtectedRoute>} />
            <Route path="/payments" element={<ProtectedRoute user={user}><Payments /></ProtectedRoute>} />
            <Route path="/report" element={<ProtectedRoute user={user}><Report /></ProtectedRoute>} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
