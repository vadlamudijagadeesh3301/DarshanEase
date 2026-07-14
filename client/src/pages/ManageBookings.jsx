import { useEffect, useState } from "react";
import API from "../api/api";
import { getAllBookings } from "../api/bookingApi";

function ManageBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await getAllBookings();
      setBookings(res.data.bookings);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteBooking = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this booking?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/bookings/${id}`);

      alert("Booking Deleted Successfully");

      fetchBookings();
    } catch (error) {
      alert(error.response?.data?.message || "Delete Failed");
    }
  };

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">
        Manage Bookings
      </h2>

      <table className="table table-bordered table-hover">

        <thead className="table-dark">
          <tr>
            <th>Devotee</th>
            <th>Temple</th>
            <th>Date</th>
            <th>Slot</th>
            <th>Persons</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((booking) => (
  <tr key={booking._id}>

    <td>{booking.devoteeName}</td>

    <td>{booking.temple?.name}</td>

    <td>{booking.slot?.date}</td>

    <td>
      {booking.slot?.startTime} - {booking.slot?.endTime}
    </td>

    <td>{booking.persons}</td>

    <td>{booking.bookingStatus}</td>

    <td>
      <button
        className="btn btn-danger btn-sm"
        onClick={() => deleteBooking(booking._id)}
      >
        Delete
      </button>
    </td>

  </tr>
))}

        </tbody>

      </table>

    </div>
  );
}

export default ManageBookings;