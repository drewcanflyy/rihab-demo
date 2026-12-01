import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Rooms from './components/Rooms';
import Amenities from './components/Amenities';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import StickyWhatsApp from './components/StickyWhatsApp';
import BookingDialog from './components/BookingDialog';
import { ROOMS } from './data/hotel';

export default function App() {
  const [rooms, setRooms] = useState(ROOMS);
  const [searchResult, setSearchResult] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);

  const toggleAvailability = (id) => {
    setRooms((prev) => prev.map((r) => (r.id === id ? { ...r, available: !r.available } : r)));
  };

  const closeDialog = () => {
    setSearchResult(null);
    setSelectedRoom(null);
  };

  return (
    <>
      <Header />
      <Hero onSearch={(res) => { setSelectedRoom(null); setSearchResult(res); }} />
      <Rooms
        rooms={rooms}
        onToggleAvailability={toggleAvailability}
        onSelectRoom={(room) => { setSearchResult(null); setSelectedRoom(room); }}
      />
      <Amenities />
      <Reviews />
      <FAQ />
      <Footer />
      <StickyWhatsApp />
      <BookingDialog rooms={rooms} searchResult={searchResult} selectedRoom={selectedRoom} onClose={closeDialog} />
    </>
  );
}
