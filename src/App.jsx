import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import UpdateEmployee from './pages/UpdateEmployee';
import SearchEmployee from './pages/SearchEmployee';
import Database from './pages/Database'; 
import './App.css';

function App() {
  return (
    <Router>
      <nav className='navbar'>
        <Link to="/" className='nav-link'>Home</Link>
        <Link to="/search" className='nav-link'>Search</Link>
        <Link to="/database" className='nav-link'>Database</Link>
      </nav>
      <div className='app-container'>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/update/:id" element={<UpdateEmployee />} />
          <Route path="/search" element={<SearchEmployee />} />
          <Route path="/database" element={<Database />} /> 
        </Routes>
      </div>
    </Router>
  );
}

export default App;