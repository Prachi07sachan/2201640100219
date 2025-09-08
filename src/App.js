
import React from'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import UrlShortenerPage from './components/UrlShortenerPage';
import UrlStatisticsPage from './components/UrlStatisticsPage';
import RedirectComponent from './components/RedirectComponent';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav>
          <Link to="/" style={{ marginRight: '10px' }}>Shortener Page</Link>
          <Link to="/stats">Statistics Page</Link>
        </nav>
        <Routes>
          <Route path="/" element={<UrlShortenerPage />} />
          <Route path="/stats" element={<UrlStatisticsPage />} />
          <Route path="/:shortcode" element={<RedirectComponent />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;