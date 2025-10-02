import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import DetailPage from './pages/DetailPage';
import 'bootstrap/dist/css/bootstrap.min.css'; // Nếu dùng Bootstrap

function App() {
  return (
    <Router>
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/post/:id" element={<DetailPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;