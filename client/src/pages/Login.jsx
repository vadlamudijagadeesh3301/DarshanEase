import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/api";
import tirumala from "../assets/tirumala.jpg";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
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
      const res = await API.post("/auth/login", formData);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("Login Successful");

      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Login Failed");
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
                    Devotee Login
                  </h2>

                  <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                      <label>Email</label>
                      <input
                        type="email"
                        className="form-control"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label>Password</label>
                      <input
                        type="password"
                        className="form-control"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn btn-success w-100"
                    >
                      Login
                    </button>

                  </form>

                  <p className="text-center mt-3">
                    Don't have an account?{" "}
                    <Link to="/register">
                      Register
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

export default Login;