import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>

      <div style={{ 
        textAlign: 'center', 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        padding: '20px' 
      }}>
        
        <nav style={{ marginBottom: '30px', background: '#f8f9fa', padding: '15px', borderRadius: '8px', width: '100%', maxWidth: '600px' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '10px' }}>
            <Link to="/" style={{ textDecoration: 'none', color: '#333' }}>Exam Project</Link>
          </div>
          
          <ul style={{ 
            listStyle: 'none', 
            padding: 0, 
            display: 'flex', 
            justifyContent: 'center', 
            gap: '20px' 
          }}>
            <li><Link style={linkStyle} to="/">Home</Link></li>
            <li><Link style={linkStyle} to="/about">About</Link></li>
            <li><Link style={linkStyle} to="/contact">Contact</Link></li>
          </ul>
        </nav>

      
        <div style={{ width: '100%', maxWidth: '600px', border: '1px solid #ddd', padding: '20px', borderRadius: '10px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

const linkStyle = {
  textDecoration: 'none',
  color: '#007bff',
  fontWeight: '500'
};

export default App;