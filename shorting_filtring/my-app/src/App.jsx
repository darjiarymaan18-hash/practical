import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import RoomList from "./pages/RoomList";   



function App() {
  return (
    <Router>
      <Navbar />
      <div className="container mt-4">
        <Routes>
        
          <Route path="/" element={<RoomList />} />
          
          <Route path="*" element={<RoomList />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
