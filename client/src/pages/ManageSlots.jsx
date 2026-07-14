import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../api/api";
import { getTempleSlots, createSlot, deleteSlot } from "../api/slotApi";

function ManageSlots() {
  const { templeId } = useParams();
  const [temple, setTemple] = useState(null);
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    date: "",
    startTime: "",
    endTime: "",
    availableSeats: "",
    price: "",
  });

  useEffect(() => {
    if (templeId) {
      fetchTempleDetails();
      fetchSlotsList();
    }
  }, [templeId]);

  const fetchTempleDetails = async () => {
    try {
      const res = await API.get(`/temples/${templeId}`);
      setTemple(res.data.temple);
    } catch (error) {
      console.error("Error fetching temple details:", error);
    }
  };

  const fetchSlotsList = async () => {
    try {
      setLoading(true);
      const res = await getTempleSlots(templeId);
      setSlots(res.data.slots || []);
    } catch (error) {
      console.error("Error fetching slots:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validations
    if (!formData.date || !formData.startTime || !formData.endTime || !formData.availableSeats || !formData.price) {
      alert("All fields are required");
      return;
    }

    try {
      const slotPayload = {
        temple: templeId,
        date: formData.date,
        startTime: formData.startTime,
        endTime: formData.endTime,
        availableSeats: Number(formData.availableSeats),
        price: Number(formData.price),
      };

      await createSlot(slotPayload);
      alert("Slot Created Successfully");
      
      // Reset form (except price/seats maybe, but clean reset is standard)
      setFormData({
        date: "",
        startTime: "",
        endTime: "",
        availableSeats: "",
        price: "",
      });

      fetchSlotsList();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to create slot");
    }
  };

  const handleDelete = async (slotId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this slot?");
    if (!confirmDelete) return;

    try {
      await deleteSlot(slotId);
      alert("Slot Deleted Successfully");
      fetchSlotsList();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete slot");
    }
  };

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Manage Slots: {temple ? temple.name : "Loading..."}</h2>
        <Link to="/admin/temples" className="btn btn-secondary">
          Back to Temples
        </Link>
      </div>

      <div className="row">
        {/* Add Slot Form */}
        <div className="col-md-4 mb-4">
          <div className="card shadow">
            <div className="card-body">
              <h4 className="card-title mb-4">Add New Slot</h4>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Date</label>
                  <input
                    type="date"
                    name="date"
                    className="form-control"
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Start Time</label>
                  <input
                    type="time"
                    name="startTime"
                    className="form-control"
                    value={formData.startTime}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">End Time</label>
                  <input
                    type="time"
                    name="endTime"
                    className="form-control"
                    value={formData.endTime}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Available Seats</label>
                  <input
                    type="number"
                    name="availableSeats"
                    className="form-control"
                    min="1"
                    value={formData.availableSeats}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Price (₹)</label>
                  <input
                    type="number"
                    name="price"
                    className="form-control"
                    min="0"
                    value={formData.price}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-success w-100">
                  Create Slot
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Slots Table */}
        <div className="col-md-8">
          <div className="card shadow">
            <div className="card-body">
              <h4 className="card-title mb-4">Existing Slots</h4>
              {loading ? (
                <div className="text-center py-4">Loading slots...</div>
              ) : slots.length === 0 ? (
                <div className="alert alert-info">No slots defined for this temple.</div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-striped table-hover align-middle">
                    <thead className="table-dark">
                      <tr>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Seats</th>
                        <th>Price</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {slots.map((slot) => (
                        <tr key={slot._id}>
                          <td>{slot.date}</td>
                          <td>
                            {slot.startTime} - {slot.endTime}
                          </td>
                          <td>{slot.availableSeats}</td>
                          <td>₹{slot.price}</td>
                          <td>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => handleDelete(slot._id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ManageSlots;
