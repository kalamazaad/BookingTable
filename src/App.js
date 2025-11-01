import React from "react";
import Header from "./components/Header";
import BookingForm from "./components/BookingForm";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Header />
      <section className="hero">
        <h1>Reserve a Table at Little Lemon</h1>
        <p>Book your favorite table easily and enjoy a Asian Chef experience.</p>
      </section>
      <BookingForm />
      <Footer />
    </div>
  );
}

export default App;
