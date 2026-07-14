import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        <Link className="navbar-brand fw-bold" to="/">
          DarshanEase
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">

          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/temples">Temples</Link>
            </li>

            {token ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/booking">
                    Booking
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/booking-history">
                    History
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/donate">
                    Donate
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/profile">
                    {user?.name || "Profile"}
                  </Link>
                </li>

                {user?.role === "admin" && (
  <li className="nav-item">
    <Link className="nav-link" to="/admin">
      Admin
    </Link>
  </li>
)}

                <li className="nav-item">
                  <button
                    className="btn btn-danger ms-2"
                    onClick={logout}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">
                    Login
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="btn btn-warning ms-2" to="/register">
                    Register
                  </Link>
                </li>
              </>    
            )}

          </ul>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;