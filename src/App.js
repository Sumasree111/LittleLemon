import React from 'react';
import Header from './components/Header';
import BookingForm from './components/BookingForm';
import Confirmation from './components/Confirmation';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div>
      <Header />
      <BookingForm />
      <Confirmation />
      <Footer />
    </div>
  );
}

export default App;