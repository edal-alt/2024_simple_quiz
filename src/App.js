import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Quiz from './components/Quiz.js';
import AboutPage from './components/AboutPage.jsx';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <nav style={{ padding: '10px', background: '#282c34', color: 'white' }}>
          <Link to="/" style={{ color: 'white', marginRight: '20px' }}>Quiz</Link>
          <Link to="/about" style={{ color: 'white' }}>About</Link>
        </nav>

        <header className="App-header">
          <Routes>
            <Route path="/" element={<Quiz />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </header>
      </div>
    </BrowserRouter>
  );
}

export default App;
