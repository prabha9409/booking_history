import Navbar from "../components/Navbar";
import FilterBar from "../components/FilterBar";
import BookingCard from "../components/BookingCard";
import bookingsData from "../data/bookings.json";
import { useState, useEffect } from "react";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    setBookings(bookingsData);
  }, []);

  return (
    <>
      <Navbar />

      <div className="container my-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2>My Bookings</h2>
            <p className="text-muted">
              Manage and track all your service bookings
            </p>
          </div>
          <button className="btn btn-success">
            <i className="bi bi-plus-lg me-2"></i>New Booking
          </button>
        </div>

        <FilterBar />

        {bookings.map((booking) => (
          <BookingCard key={booking.id} booking={booking} />
        ))}
      </div>
    </>
  );
};

export default MyBookings;

