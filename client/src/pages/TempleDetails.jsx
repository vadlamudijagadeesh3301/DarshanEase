import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../api/api";
import { getTempleSlots } from "../api/slotApi";
import tirumala from "../assets/tirumala.jpg";

function TempleDetails() {
  const { id } = useParams();

  const [temple, setTemple] = useState(null);
  const [slots, setSlots] = useState([]);

  useEffect(() => {
    getTemple();
    fetchSlots();
  }, []);

  const getTemple = async () => {
    try {
      const res = await API.get(`/temples/${id}`);
      setTemple(res.data.temple);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchSlots = async () => {
    try {
      const res = await getTempleSlots(id);
      setSlots(res.data.slots);
    } catch (err) {
      console.log(err);
    }
  };

  if (!temple) {
    return (
      <h3 className="text-center mt-5">
        Loading...
      </h3>
    );
  }

  return (
    <div className="container mt-5">

      <div className="card shadow">

        <img
          src={temple.image || tirumala}
          className="card-img-top"
          alt="Temple"
          style={{
            height: "400px",
            objectFit: "cover",
          }}
        />

        <div className="card-body">

          <h2>{temple.name}</h2>

          <hr />

          <p>
            <strong>Location:</strong> {temple.location}
          </p>

          <p>
            <strong>Description:</strong> {temple.description}
          </p>

          <p>
            <strong>Opening Time:</strong> {temple.openingTime}
          </p>

          <p>
            <strong>Closing Time:</strong> {temple.closingTime}
          </p>

          <hr />

          <h4>Available Darshan Slots</h4>

          {slots.length === 0 ? (
            <p className="text-danger">No Slots Available</p>
          ) : (
            <table className="table table-bordered mt-3">
              <thead className="table-dark">
                <tr>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Seats</th>
                  <th>Price</th>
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
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          <Link
            to={`/booking?temple=${temple._id}`}
            className="btn btn-success me-3"
          >
            Book Darshan
          </Link>

          <Link
            to="/temples"
            className="btn btn-secondary"
          >
            Back
          </Link>

        </div>

      </div>

    </div>
  );
}

export default TempleDetails;