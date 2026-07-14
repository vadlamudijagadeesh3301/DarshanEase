import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  FaUniversity,
  FaCreditCard,
  FaGooglePay,
  FaMoneyBillWave,
} from "react-icons/fa";

function Payment() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const [method, setMethod] = useState("upi");
  const [loading, setLoading] = useState(false);

  if (!state) {
    return (
      <div className="container mt-5 text-center">
        <h3>No Booking Found</h3>

        <button
          className="btn btn-primary mt-3"
          onClick={() => navigate("/booking-history")}
        >
          Go to Booking History
        </button>
      </div>
    );
  }

  const {
    bookingId,
    temple,
    devoteeName,
    email,
    slot,
    persons,
    totalAmount,
  } = state;

  const handlePayment = () => {
    setLoading(true);

    setTimeout(() => {
      navigate("/ticket", {
        state: {
          bookingId,
          temple,
          devoteeName,
          email,
          slot,
          persons,
          totalAmount,
          bookingStatus: "Booked",
          paymentStatus: "Paid",
          paymentId:
            "PAY" + Math.random().toString(36).substring(2, 10).toUpperCase(),
        },
      });
    }, 2500);
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "700px" }}>
      <div className="card shadow-lg border-0">

        <div className="card-header bg-success text-white text-center">
          <h2>Temple Darshan Payment</h2>
        </div>

        <div className="card-body">

          <h4 className="text-center mb-4">
            Amount Payable
          </h4>

          <h1 className="text-center text-success">
            ₹ {totalAmount}
          </h1>

          <hr />

          <h5>Select Payment Method</h5>

          <div className="list-group mt-3">

            <button
              className={`list-group-item list-group-item-action ${
                method === "upi" ? "active" : ""
              }`}
              onClick={() => setMethod("upi")}
            >
              <FaGooglePay /> UPI
            </button>

            <button
              className={`list-group-item list-group-item-action ${
                method === "card" ? "active" : ""
              }`}
              onClick={() => setMethod("card")}
            >
              <FaCreditCard /> Credit / Debit Card
            </button>

            <button
              className={`list-group-item list-group-item-action ${
                method === "netbanking" ? "active" : ""
              }`}
              onClick={() => setMethod("netbanking")}
            >
              <FaUniversity /> Net Banking
            </button>

            <button
              className={`list-group-item list-group-item-action ${
                method === "cash" ? "active" : ""
              }`}
              onClick={() => setMethod("cash")}
            >
              <FaMoneyBillWave /> Pay at Counter
            </button>

          </div>

          <div className="text-center mt-5">

            <button
              className="btn btn-success btn-lg"
              onClick={handlePayment}
              disabled={loading}
            >
              {loading ? "Processing Payment..." : "Pay Now"}
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Payment;