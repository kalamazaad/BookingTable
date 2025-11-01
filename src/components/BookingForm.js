import React, { useState } from "react";
import "./BookingForm.css";

function BookingForm() {
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    diners: 1,
    name: "",
    contact: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Table booked successfully for ${formData.name}! 🍋`);
  };

  return (
    <section id="booking" className="booking-section">
      <h2>Book a Table</h2>
      <form className="booking-form" onSubmit={handleSubmit}>
        <label>Date:</label>
        <input type="date" name="date" value={formData.date} onChange={handleChange} required />

        <label>Time:</label>
        <input type="time" name="time" value={formData.time} onChange={handleChange}  required />

        <label>Number of Diners:</label>
        <input type="number" name="diners" min="1" max="10" value={formData.diners} onChange={handleChange} placeholder="atmost 10"required />

        <label>Full Name:</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="full name" required />

        <label>Contact Info:</label>
        <input type="tel" name="contact" value={formData.contact} onChange={handleChange} placeholder="contact number" required />

        <button type="submit">Reserve Now</button>
      </form>
    </section>
  );
}

export default BookingForm;
