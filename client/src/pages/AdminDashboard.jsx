import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/api";
import { FaDownload, FaSearch } from "react-icons/fa";

function AdminDashboard() {
  const [stats, setStats] = useState({
    temples: 0,
    bookings: 0,
    users: 0,
    revenue: 0,
  });

  const [bookings, setBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const templeRes = await API.get("/temples");
      const bookingRes = await API.get("/bookings/all");
      const userRes = await API.get("/auth/users");

      const allBookings = bookingRes.data.bookings || [];
      setBookings(allBookings);

      const revenue = allBookings.reduce(
        (sum, item) => sum + item.totalAmount,
        0
      );

      setStats({
        temples: templeRes.data.temples.length,
        bookings: allBookings.length,
        users: userRes.data.users.length,
        revenue,
      });
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // Filter Bookings/Pilgrims
  const filteredBookings = bookings.filter((b) => {
    const term = searchTerm.toLowerCase();
    return (
      b.devoteeName?.toLowerCase().includes(term) ||
      b.email?.toLowerCase().includes(term) ||
      b.temple?.name?.toLowerCase().includes(term) ||
      b.bookingStatus?.toLowerCase().includes(term)
    );
  });

  // Export to CSV/Excel Functionality
  const exportToCSV = () => {
    if (filteredBookings.length === 0) {
      alert("No data available to download.");
      return;
    }

    const headers = [
      "Booking ID",
      "Devotee Name",
      "Email Address",
      "Temple",
      "Location",
      "Darshan Date",
      "Time Slot",
      "No of Persons",
      "Total Amount Paid (INR)",
      "Booking Status",
      "Payment Status",
      "Booked At",
    ];

    const rows = filteredBookings.map((b) => [
      b._id,
      b.devoteeName,
      b.email,
      b.temple?.name || "N/A",
      b.temple?.location || "N/A",
      b.slot?.date || "N/A",
      b.slot ? `${b.slot.startTime} - ${b.slot.endTime}` : "N/A",
      b.persons,
      b.totalAmount,
      b.bookingStatus,
      b.paymentStatus,
      b.createdAt ? new Date(b.createdAt).toLocaleString() : "N/A",
    ]);

    // Construct CSV String
    const csvContent =
      "data:text/csv;charset=utf-8,\uFEFF" + // BOM for Excel UTF-8 compatibility
      [
        headers.join(","),
        ...rows.map((row) =>
          row
            .map((val) => `"${String(val).replace(/"/g, '""')}"`) // Escape quotes
            .join(",")
        ),
      ].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `DarshanEase_Pilgrims_Analytics_${new Date().toISOString().split("T")[0]}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="container mt-5 mb-5">
      <h2 className="mb-4 text-center fw-bold">Admin Dashboard</h2>

      {/* Analytics Statistics Cards */}
      <div className="row g-4 mb-5">
        <div className="col-md-3">
          <div className="card shadow border-0 text-center bg-primary text-white py-3">
            <div className="card-body">
              <h2 className="fw-bold mb-1">{stats.temples}</h2>
              <p className="mb-0 text-white-50 fw-semibold">Total Temples</p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow border-0 text-center bg-success text-white py-3">
            <div className="card-body">
              <h2 className="fw-bold mb-1">{stats.bookings}</h2>
              <p className="mb-0 text-white-50 fw-semibold">Total Bookings</p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow border-0 text-center bg-info text-white py-3">
            <div className="card-body">
              <h2 className="fw-bold mb-1">{stats.users}</h2>
              <p className="mb-0 text-white-50 fw-semibold">Total Users</p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow border-0 text-center bg-dark text-white py-3">
            <div className="card-body">
              <h2 className="fw-bold mb-1">₹{stats.revenue}</h2>
              <p className="mb-0 text-white-50 fw-semibold">Total Revenue</p>
            </div>
          </div>
        </div>
      </div>

      {/* Administration Quick Access */}
      <div className="card shadow-sm border-0 p-4 mb-5 bg-white">
        <h4 className="fw-bold mb-4">Quick Management Actions</h4>
        <div className="row g-3">
          <div className="col-md-3">
            <Link className="btn btn-primary w-100 py-2 fw-semibold" to="/admin/add-temple">
              Add Temple
            </Link>
          </div>
          <div className="col-md-3">
            <Link className="btn btn-success w-100 py-2 fw-semibold" to="/admin/temples">
              Manage Temples
            </Link>
          </div>
          <div className="col-md-3">
            <Link className="btn btn-warning w-100 py-2 fw-semibold" to="/admin/bookings">
              Manage Bookings
            </Link>
          </div>
          <div className="col-md-3">
            <Link className="btn btn-dark w-100 py-2 fw-semibold" to="/admin/users">
              Manage Users
            </Link>
          </div>
        </div>
      </div>

      {/* Pilgrim Directory and Download Analytics */}
      <div className="card shadow border-0 p-4 bg-white">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
          <div>
            <h4 className="fw-bold mb-1">Pilgrim Directory & Analytics</h4>
            <p className="text-muted mb-0">Search and download list of registered devotees and darshan bookings</p>
          </div>
          <button
            onClick={exportToCSV}
            className="btn btn-success fw-bold d-flex align-items-center justify-content-center gap-2 px-4 py-2 hover-scale"
            disabled={filteredBookings.length === 0}
          >
            <FaDownload /> Download Excel/CSV
          </button>
        </div>

        {/* Filter search box */}
        <div className="mb-4">
          <div className="input-group" style={{ maxWidth: "450px" }}>
            <span className="input-group-text bg-light border-end-0">
              <FaSearch className="text-muted" />
            </span>
            <input
              type="text"
              className="form-control bg-light border-start-0"
              placeholder="Search by devotee name, email, temple..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Directory Table */}
        {loading ? (
          <div className="text-center py-5">Loading Pilgrim Directory...</div>
        ) : filteredBookings.length === 0 ? (
          <div className="alert alert-info">No pilgrim records match your search criteria.</div>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle">
              <thead className="table-dark">
                <tr>
                  <th>Devotee Name</th>
                  <th>Email</th>
                  <th>Temple</th>
                  <th>Date & Time Slot</th>
                  <th>Persons</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredBookings.map((booking) => (
                  <tr key={booking._id}>
                    <td>
                      <span className="fw-semibold">{booking.devoteeName}</span>
                    </td>
                    <td>{booking.email}</td>
                    <td>{booking.temple?.name || "N/A"}</td>
                    <td>
                      <div>{booking.slot?.date || "N/A"}</div>
                      <small className="text-muted">
                        {booking.slot ? `${booking.slot.startTime} - ${booking.slot.endTime}` : "N/A"}
                      </small>
                    </td>
                    <td>{booking.persons}</td>
                    <td>₹{booking.totalAmount}</td>
                    <td>
                      <span
                        className={`badge px-2 py-1 rounded-pill ${
                          booking.bookingStatus === "Booked"
                            ? "bg-success-subtle text-success"
                            : "bg-warning-subtle text-warning"
                        }`}
                      >
                        {booking.bookingStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;