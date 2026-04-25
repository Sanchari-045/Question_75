import { useState } from "react";
import "./App.css";

const ROWS = 6;
const COLS = 8;
const TICKET_PRICE = 150;

export default function App() {
  const [selectedSeats, setSelectedSeats] = useState([]);

  // Example booked seats (cannot be selected)
  const bookedSeats = ["0-2", "1-4", "2-5", "4-1"];

  const handleSeatClick = (row, col) => {
    const seatId = `${row}-${col}`;

    if (bookedSeats.includes(seatId)) return;

    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((seat) => seat !== seatId)
        : [...prev, seatId]
    );
  };

  const getSeatClass = (row, col) => {
    const seatId = `${row}-${col}`;

    if (bookedSeats.includes(seatId)) return "seat booked";
    if (selectedSeats.includes(seatId)) return "seat selected";
    return "seat";
  };

  return (
    <div className="container">
      <h1 className="title">🎬 Movie Ticket Booking</h1>
      <h2 className="movie-name">Movie: M.S. Dhoni: The Untold Story</h2>

      <div className="seat-grid">
        {Array.from({ length: ROWS }).map((_, row) =>
          Array.from({ length: COLS }).map((_, col) => (
            <div
              key={`${row}-${col}`}
              className={getSeatClass(row, col)}
              onClick={() => handleSeatClick(row, col)}
            ></div>
          ))
        )}
      </div>

      <div className="summary">
        <p>Selected Seats: {selectedSeats.length}</p>
        <p>Total Price: ₹{selectedSeats.length * TICKET_PRICE}</p>
      </div>

      <div className="legend">
        <span className="seat"></span> Available
        <span className="seat selected"></span> Selected
        <span className="seat booked"></span> Booked
      </div>
    </div>
  );
}