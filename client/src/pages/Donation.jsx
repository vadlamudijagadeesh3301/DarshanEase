import { useState, useEffect } from "react";
import API from "../api/api";

function Donation() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [temples, setTemples] = useState([]);
  const [selectedTemple, setSelectedTemple] = useState("");
  const [donorName, setDonorName] = useState(user.name || "");
  const [email, setEmail] = useState(user.email || "");
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchTemples();
  }, []);

  const fetchTemples = async () => {
    try {
      const res = await API.get("/temples");
      setTemples(res.data.temples || []);
    } catch (err) {
      console.log("Error loading temples:", err);
    }
  };

  const donate = async (e) => {
    e.preventDefault();

    if (!selectedTemple) {
      return alert("Please select a temple");
    }

    if (!donorName.trim()) {
      return alert("Please enter donor name");
    }

    if (!email.trim()) {
      return alert("Please enter email");
    }

    if (!amount || Number(amount) <= 0) {
      return alert("Enter a valid donation amount");
    }

    try {
      setLoading(true);

      await API.post("/donations", {
        temple: selectedTemple,
        donorName,
        email,
        amount: Number(amount),
        paymentMethod,
        message,
      });

      alert("Donation Successful 🙏 Thank you for your contribution.");

      // Reset form fields
      setSelectedTemple("");
      setAmount("");
      setPaymentMethod("UPI");
      setMessage("");
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Donation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "600px" }}>
      <div className="card shadow">
        <div className="card-header bg-warning text-dark text-center py-3">
          <h3 className="mb-0">🛕 Temple Donation</h3>
        </div>

        <div className="card-body p-4">
          <form onSubmit={donate}>
            <div className="mb-3">
              <label className="form-label fw-bold">Select Temple</label>
              <select
                className="form-select"
                value={selectedTemple}
                onChange={(e) => setSelectedTemple(e.target.value)}
                required
              >
                <option value="">Choose Temple</option>
                {temples.map((temple) => (
                  <option key={temple._id} value={temple._id}>
                    {temple.name} ({temple.location})
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Donor Name</label>
              <input
                type="text"
                className="form-control"
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                placeholder="Enter donor name"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Email Address</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email address"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Donation Amount (₹)</label>
              <input
                type="number"
                className="form-control"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount (min ₹1)"
                min="1"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Payment Method</label>
              <select
                className="form-select"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                required
              >
                <option value="UPI">UPI</option>
                <option value="Card">Card</option>
                <option value="Net Banking">Net Banking</option>
                <option value="Cash">Cash</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Message (Optional)</label>
              <textarea
                className="form-control"
                rows="3"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your wishes/prayers..."
              />
            </div>

            <button
              type="submit"
              className="btn btn-success w-100 py-2 fw-bold mt-2"
              disabled={loading}
            >
              {loading ? "Processing..." : "Donate Now"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Donation;