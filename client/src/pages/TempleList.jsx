import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/api";
import tirumala from "../assets/tirumala.jpg";

function TempleList() {
  const [temples, setTemples] = useState([]);

  useEffect(() => {
    fetchTemples();
  }, []);

  const fetchTemples = async () => {
    try {
      const res = await API.get("/temples");
      console.log(res.data);

      setTemples(res.data.temples);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">
        Available Temples
      </h2>

      <div className="row">

        {temples.map((temple) => (

          <div className="col-md-4 mb-4" key={temple._id}>

            <div className="card shadow h-100">

              <img
                src={temple.image || tirumala}
                className="card-img-top"
                alt="Temple"
                style={{
                  height: "220px",
                  objectFit: "cover",
                }}
              />

              <div className="card-body">

                <h4>{temple.name}</h4>

                <p>
                  <strong>Location:</strong>{" "}
                  {temple.location}
                </p>

                <p>{temple.description}</p>

                <Link
                  to={`/temples/${temple._id}`}
                  className="btn btn-primary w-100"
                >
                  View Details
                </Link>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default TempleList;