import React, { useState } from "react";

const ReservationForm = () => {
  const [formData, setFormData] = useState({ name: "", email: "", date: "", guests: 1 });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Booking Successful for ${formData.name}!`);
    console.log(formData);
  };

  return (
    <div className="card mx-auto shadow p-4" style={{ maxWidth: "500px" }}>
      <h2 className="text-center mb-4">Book Your Stay</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3 text-start">
          <label className="form-label">Full Name</label>
          <input type="text" className="form-control" placeholder="Enter your name" 
            onChange={(e) => setFormData({...formData, name: e.target.value})} required />
        </div>
        <div className="mb-3 text-start">
          <label className="form-label">Email Address</label>
          <input type="email" className="form-control" placeholder="email@example.com"
            onChange={(e) => setFormData({...formData, email: e.target.value})} required />
        </div>
        <div className="row">
          <div className="col-md-6 mb-3 text-start">
            <label className="form-label">Check-in Date</label>
            <input type="date" className="form-control" 
              onChange={(e) => setFormData({...formData, date: e.target.value})} required />
          </div>
          <div className="col-md-6 mb-3 text-start">
            <label className="form-label">Guests</label>
            <input type="number" className="form-control" min="1" 
              onChange={(e) => setFormData({...formData, guests: e.target.value})} required />
          </div>
        </div>
        <button type="submit" className="btn btn-primary w-100 mt-3">Confirm Booking</button>
      </form>
    </div>
  );
};

export default ReservationForm;

