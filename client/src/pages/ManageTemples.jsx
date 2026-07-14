import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/api";

function ManageTemples() {
  const [temples, setTemples] = useState([]);

  useEffect(() => {
    fetchTemples();
  }, []);

  const fetchTemples = async () => {
    try {
      const res = await API.get("/temples");
      setTemples(res.data.temples);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteTemple = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this temple?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/temples/${id}`);

      alert("Temple Deleted Successfully");

      fetchTemples();
    } catch (error) {
      alert(error.response?.data?.message || "Delete Failed");
    }
  };

  return (
    <div className="container mt-5">

      <div className="d-flex justify-content-between mb-4">

        <h2>Manage Temples</h2>

        <Link
          to="/admin/add-temple"
          className="btn btn-success"
        >
          Add Temple
        </Link>

      </div>

      <table className="table table-bordered table-hover">

        <thead className="table-dark">

          <tr>
            <th>Name</th>
            <th>Location</th>
            <th>Opening</th>
            <th>Closing</th>
            <th>Actions</th>
          </tr>

        </thead>

        <tbody>

          {temples.map((temple) => (

            <tr key={temple._id}>

              <td>{temple.name}</td>

              <td>{temple.location}</td>

              <td>
                {temple.openingTime}
             </td>

             <td>
                {temple.closingTime}
             </td>

              <td>

                <Link
                  to={`/admin/slots/${temple._id}`}
                  className="btn btn-info btn-sm me-2"
                >
                  Manage Slots
                </Link>

                <Link
                  to={`/admin/edit-temple/${temple._id}`}
                  className="btn btn-warning btn-sm me-2"
                >
                  Edit
                </Link>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteTemple(temple._id)}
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

export default ManageTemples;