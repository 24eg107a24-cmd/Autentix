import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import SignIn from './pages/SignIn.jsx';
import About from './pages/About.jsx';
import Dashboard from './pages/Dashboard.jsx';

function App() {
  const location = useLocation();
  const isDashboardPage = location.pathname === '/dashboard';
  const isSignInPage = location.pathname === '/signin';
  const hidePublicChrome = isDashboardPage || isSignInPage;

  return (
    <>
      {!hidePublicChrome && <Navbar />}

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/about" element={<About />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {!hidePublicChrome && <Footer />}
    </>
  );
}

export default App;
