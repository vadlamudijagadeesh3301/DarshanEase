import { useEffect, useState } from "react";
import { getMyBookings } from "../api/bookingApi";

function BookingHistory() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await getMyBookings();
      setBookings(res.data.bookings);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">My Booking History</h2>

      {bookings.length === 0 ? (
        <div className="alert alert-info">
          No bookings found.
        </div>
      ) : (
        bookings.map((booking) => (
          <div className="card mb-3 shadow-sm" key={booking._id}>
            <div className="card-body">

              <h4>{booking.temple?.name}</h4>

              <p>
                <strong>Location:</strong>{" "}
                {booking.temple?.location}
              </p>

              <p>
                <strong>Slot:</strong>{" "}
                {booking.slot?.date} |{" "}
                {booking.slot?.startTime} -{" "}
                {booking.slot?.endTime}
              </p>

              <p>
                <strong>Devotee:</strong>{" "}
                {booking.devoteeName}
              </p>

              <p>
                <strong>Email:</strong>{" "}
                {booking.email}
              </p>

              <p>
                <strong>Persons:</strong>{" "}
                {booking.persons}
              </p>

              <p>
                <strong>Total Amount:</strong> ₹
                {booking.totalAmount}
              </p>

              <p>
                <strong>Booking Status:</strong>{" "}
                {booking.bookingStatus}
              </p>

              <p>
                <strong>Payment Status:</strong>{" "}
                {booking.paymentStatus}
              </p>

            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default BookingHistory;