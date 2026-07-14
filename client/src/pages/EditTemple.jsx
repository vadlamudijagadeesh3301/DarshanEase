import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/api";
import { normalizeImageUrl } from "../utils/urlHelper";

function EditTemple() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    description: "",
    image: "",
    openingTime: "",
    closingTime: "",
  });

  useEffect(() => {
    if (id) {
      fetchTemple();
    }
  }, [id]);

  const fetchTemple = async () => {
    try {
      const res = await API.get(`/temples/${id}`);

      console.log("Temple Response:", res.data);

      const temple = res.data.temple;

      setFormData({
        name: temple.name || "",
        location: temple.location || "",
        description: temple.description || "",
        image: temple.image || "",
        openingTime: temple.openingTime || "",
        closingTime: temple.closingTime || "",
      });
    } catch (error) {
      console.log("Error:", error);
      console.log("Response:", error.response);

      alert(
        error.response?.data?.message ||
          error.message ||
          "Unable to load temple."
      );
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

    try {
      const submissionData = {
        ...formData,
        image: normalizeImageUrl(formData.image),
      };
      await API.put(`/temples/${id}`, submissionData);

      alert("Temple Updated Successfully");

      navigate("/admin/temples");
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          error.message ||
          "Update Failed"
      );
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Edit Temple</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Temple Name</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Location</label>
          <input
            type="text"
            className="form-control"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Description</label>
          <textarea
            className="form-control"
            rows="4"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Image URL</label>
          <input
            type="text"
            className="form-control"
            name="image"
            value={formData.image}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="mb-2">Temple Timings</label>

          <div className="row">
            <div className="col-md-6">
              <label>Opening Time</label>
              <input
                type="time"
                className="form-control"
                name="openingTime"
                value={formData.openingTime}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6">
              <label>Closing Time</label>
              <input
                type="time"
                className="form-control"
                name="closingTime"
                value={formData.closingTime}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <button className="btn btn-primary w-100">
          Update Temple
        </button>
      </form>
    </div>
  );
}

export default EditTemple;