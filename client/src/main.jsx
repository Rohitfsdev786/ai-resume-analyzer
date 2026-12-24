import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router';
import Home from './pages/Home.jsx';
import History from './pages/History.jsx';
import './style.css';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <header>
      <strong><span className="logo">AI</span>Resume Analyzer</strong>
      <nav><NavLink to="/">Analyze</NavLink><NavLink to="/history">History</NavLink></nav>
    </header>
    <main>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/history" element={<History />} />
      </Routes>
    </main>
  </BrowserRouter>
);
