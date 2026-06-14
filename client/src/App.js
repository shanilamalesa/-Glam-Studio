import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Appointments from './pages/Appointments';
import Complaints from './pages/Complaints';

function App() {
  const token = localStorage.getItem('token');

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/appointments" element={token ? <Appointments /> : <Navigate to="/" />} />
        <Route path="/complaints" element={token ? <Complaints /> : <Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;