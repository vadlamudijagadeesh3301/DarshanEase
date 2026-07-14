import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/api";
import tirumala from "../assets/tirumala.jpg";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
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
      const res = await API.post("/auth/register", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      alert(res.data.message);

      navigate("/login");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Registration Failed"
      );
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">

        <div className="col-md-10">

          <div className="card shadow-lg">

            <div className="row g-0">

              <div className="col-md-6">
                <img
                  src={tirumala}
                  alt="Tirumala Temple"
                  className="img-fluid h-100"
                  style={{
                    objectFit: "cover",
                    borderTopLeftRadius: "8px",
                    borderBottomLeftRadius: "8px",
                  }}
                />
              </div>

              <div className="col-md-6">

                <div className="card-body p-5">

                  <h2 className="text-center mb-4">
                    Devotee Registration
                  </h2>

                  <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                      <label className="form-label">
                        Full Name
                      </label>

                      <input
                        type="text"
                        className="form-control"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter Full Name"
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">
                        Email
                      </label>

                      <input
                        type="email"
                        className="form-control"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter Email"
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">
                        Mobile Number
                      </label>

                      <input
                        type="text"
                        className="form-control"
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleChange}
                        placeholder="Enter Mobile Number"
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">
                        Password
                      </label>

                      <input
                        type="password"
                        className="form-control"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter Password"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn btn-success w-100"
                    >
                      Register
                    </button>

                  </form>

                  <p className="text-center mt-3">
                    Already have an account?{" "}
                    <Link to="/login">
                      Login
                    </Link>
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Register;