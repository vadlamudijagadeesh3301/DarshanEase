import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import API from "../api/api";
import { getTempleSlots } from "../api/slotApi";

function Booking() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const templeId = searchParams.get("temple");

  const [temples, setTemples] = useState([]);
  const [selectedTemple, setSelectedTemple] = useState(templeId || "");
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [devoteeName, setDevoteeName] = useState("");
  const [email, setEmail] = useState("");
  const [devotees, setDevotees] = useState(1);

  useEffect(() => {
    fetchTemples();
  }, []);

  useEffect(() => {
    if (selectedTemple) {
      fetchSlots(selectedTemple);
    } else {
      setSlots([]);
      setSelectedSlot("");
    }
  }, [selectedTemple]);

  const fetchTemples = async () => {
    try {
      const res = await API.get("/temples");
      setTemples(res.data.temples || []);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchSlots = async (id) => {
    try {
      const res = await getTempleSlots(id);
      setSlots(res.data.slots || []);
    } catch (err) {
      console.log(err);
      alert("Unable to load slots.");
    }
  };

  const selected = slots.find((s) => s._id === selectedSlot);

  const handleBooking = async () => {
  if (!selectedSlot) {
    return alert("Please select a slot");
  }

  if (!devoteeName.trim()) {
    return alert("Please enter devotee name");
  }

  if (!email.trim()) {
    return alert("Please enter email");
  }

  try {
    const selectedTempleDetails = temples.find((t) => t._id === selectedTemple);
    const templeName = selectedTempleDetails ? selectedTempleDetails.name : "Temple Darshan";

    const res = await API.post("/bookings", {
      temple: selectedTemple,
      slot: selectedSlot,
      devoteeName,
      email,
      persons: Number(devotees),
    });

    navigate("/payment", {
      state: {
        bookingId: res.data.booking._id,
        temple: templeName,
        devoteeName,
        email,
        slot: selected,
        persons: Number(devotees),
        totalAmount: selected.price * Number(devotees),
        bookingStatus: "Booked",
        paymentStatus: "Pending",
      },
    });

  } catch (err) {
    console.log(err.response?.data);
    alert(err.response?.data?.message || "Booking Failed");
  }
};

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Book Darshan</h2>

      <div className="mb-3">
        <label>Select Temple</label>
        <select
          className="form-control"
          value={selectedTemple}
          onChange={(e) => setSelectedTemple(e.target.value)}
          disabled={!!templeId}
        >
          <option value="">Choose Temple</option>
          {temples.map((t) => (
            <option key={t._id} value={t._id}>
              {t.name} ({t.location})
            </option>
          ))}
        </select>
      </div>

      <div className="mb-3">
        <label>Select Slot</label>

        <select
          className="form-control"
          value={selectedSlot}
          onChange={(e) => setSelectedSlot(e.target.value)}
        >
          <option value="">Choose Slot</option>

          {slots.map((slot) => (
            <option key={slot._id} value={slot._id}>
              {slot.date} | {slot.startTime} - {slot.endTime} | ₹{slot.price}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-3">
        <label>Devotee Name</label>

        <input
          type="text"
          className="form-control"
          value={devoteeName}
          onChange={(e) => setDevoteeName(e.target.value)}
          placeholder="Enter devotee name"
        />
      </div>

      <div className="mb-3">
        <label>Email</label>

        <input
          type="email"
          className="form-control"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter email"
        />
      </div>

      <div className="mb-3">
        <label>No. of Devotees</label>

        <input
          type="number"
          className="form-control"
          min="1"
          value={devotees}
          onChange={(e) => setDevotees(e.target.value)}
        />
      </div>

      {selected && (
        <div className="alert alert-info">
          <h5>Total Amount : ₹{selected.price * Number(devotees)}</h5>
        </div>
      )}

      <button
        className="btn btn-success"
        onClick={handleBooking}
        disabled={!selectedSlot}
      >
        Confirm Booking
      </button>
    </div>
  );
}

export default Booking;