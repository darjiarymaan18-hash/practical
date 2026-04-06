import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import PrivateRoute from "./components/PrivateRoute";
import RoomList from "./pages/RoomList";
import RoomDetails from "./pages/RoomDetails";
import ReservationForm from "./pages/ReservationForm";
import ReservationList from "./pages/ReservationList";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container mt-4">
        <Routes>
      
          <Route path="/" element={<RoomList />} />
          <Route path="/room/:id" element={<RoomDetails />} />
        
          <Route path="/book" element={<PrivateRoute component={ReservationForm} />} />
          <Route path="/my-reservations" element={<PrivateRoute component={ReservationList} />} />
          
          <Route path="*" element={<h2 className="text-center">404 - Page Not Found</h2>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

