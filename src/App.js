import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Quiz from './components/Quiz.js';
import IntroductionPage from './components/IntroductionPage.jsx';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <nav style={{ padding: '10px', background: '#282c34', color: 'white' }}>
          <Link to="/" style={{ color: 'white', marginRight: '20px' }}>Quiz</Link>
          <Link to="/quiz" style={{ color: 'white' }}>Introduction</Link>
        </nav>

        <header className="App-header">
          <Routes>
            <Route path="/" element={<Quiz />} />
            <Route path="/quiz" element={<IntroductionPage />} />
          </Routes>
        </header>
      </div>
    </BrowserRouter>
  );
}

export default App;