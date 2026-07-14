import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import { normalizeImageUrl } from "../utils/urlHelper";

function AddTemple() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
  name: "",
  location: "",
  description: "",
  image: "",
  openingTime: "",
  closingTime: "",
});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const submissionData = {
        ...formData,
        image: normalizeImageUrl(formData.image),
      };
      await API.post("/temples", submissionData);

      alert("Temple Added Successfully");

      navigate("/admin/temples");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to Add Temple");
    }
  };

  return (
    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-8">

          <div className="card shadow">

            <div className="card-body">

              <h2 className="text-center mb-4">
                Add New Temple
              </h2>

              <form onSubmit={handleSubmit}>

                <div className="mb-3">
                  <label>Temple Name</label>

                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label>Location</label>

                  <input
                    type="text"
                    name="location"
                    className="form-control"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label>Description</label>

                  <textarea
                    name="description"
                    rows="4"
                    className="form-control"
                    value={formData.description}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <div className="mb-3">
                  <label>Image URL</label>

                  <input
                    type="text"
                    name="image"
                    className="form-control"
                    value={formData.image}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="row">

  <div className="col-md-6 mb-3">
    <label>Opening Time</label>

    <input
      type="time"
      name="openingTime"
      className="form-control"
      value={formData.openingTime}
      onChange={handleChange}
      required
    />
  </div>

  <div className="col-md-6 mb-3">
    <label>Closing Time</label>

    <input
      type="time"
      name="closingTime"
      className="form-control"
      value={formData.closingTime}
      onChange={handleChange}
      required
    />
  </div>

</div>

                <button
                  type="submit"
                  className="btn btn-success w-100"
                >
                  Add Temple
                </button>

              </form>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AddTemple;