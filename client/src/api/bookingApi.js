import API from "./api";

// Get logged-in user's bookings
export const getMyBookings = () => {
  return API.get("/bookings");
};

// Get all bookings (Admin)
export const getAllBookings = () => {
  return API.get("/bookings/all");
};

// Update booking status
export const updateBookingStatus = (id, bookingStatus) => {
  return API.put(`/bookings/${id}`, { bookingStatus });
};

// Delete booking
export const deleteBooking = (id) => {
  return API.delete(`/bookings/${id}`);
};