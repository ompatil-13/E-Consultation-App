import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SimpleUserPortal from './components/SimpleUserPortal';
import SimpleAdminDashboard from './components/SimpleAdminDashboard';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<SimpleUserPortal />} />
          <Route path="/admin" element={<SimpleAdminDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

