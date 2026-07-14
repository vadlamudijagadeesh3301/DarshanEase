import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import TempleList from "./pages/TempleList";
import TempleDetails from "./pages/TempleDetails";
import Booking from "./pages/Booking";
import BookingHistory from "./pages/BookingHistory";
import Profile from "./pages/Profile";

import AdminDashboard from "./pages/AdminDashboard";
import AddTemple from "./pages/AddTemple";
import ManageTemples from "./pages/ManageTemples";
import EditTemple from "./pages/EditTemple";
import ManageBookings from "./pages/ManageBookings";
import ManageUsers from "./pages/ManageUsers"
import Payment from "./pages/Payment";;
import Ticket from "./pages/Ticket";
import Donation from "./pages/Donation";
import ManageSlots from "./pages/ManageSlots";


function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/temples" element={<TempleList />} />

        <Route path="/temples/:id" element={<TempleDetails />} />

        <Route
          path="/booking"
          element={
            <ProtectedRoute>
              <Booking />
            </ProtectedRoute>
          }
        />

        <Route
          path="/booking-history"
          element={
            <ProtectedRoute>
              <BookingHistory />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
           <ProtectedRoute adminOnly>
   <AdminDashboard />
</ProtectedRoute>
          }
        />

        <Route
          path="/admin/add-temple"
          element={
            <ProtectedRoute adminOnly>
              <AddTemple />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/temples"
          element={
            <ProtectedRoute adminOnly>
              <ManageTemples />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/bookings"
          element={
            <ProtectedRoute adminOnly>
              <ManageBookings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/edit-temple/:id"
          element={
            <ProtectedRoute adminOnly>
              <EditTemple />
            </ProtectedRoute>
            }
        />

        <Route
          path="/admin/slots/:templeId"
          element={
            <ProtectedRoute adminOnly>
              <ManageSlots />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
            <ProtectedRoute adminOnly>
              <ManageUsers />
            </ProtectedRoute>
          }
        />
        <Route
  path="/payment"
  element={
    <ProtectedRoute>
      <Payment />
    </ProtectedRoute>
  }
/>
        <Route
  path="/ticket"
  element={
    <ProtectedRoute>
      <Ticket />
    </ProtectedRoute>
  }
/>
<Route
  path="/donate"
  element={
    <ProtectedRoute>
      <Donation />
    </ProtectedRoute>
  }
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;