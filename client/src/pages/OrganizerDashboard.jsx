function OrganizerDashboard() {
  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">
        Organizer Dashboard
      </h2>

      <div className="row">

        <div className="col-md-3 mb-3">
          <div className="card bg-primary text-white">
            <div className="card-body text-center">
              <h3>5</h3>
              <p>Total Temples</p>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card bg-success text-white">
            <div className="card-body text-center">
              <h3>120</h3>
              <p>Total Slots</p>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card bg-warning text-dark">
            <div className="card-body text-center">
              <h3>64</h3>
              <p>Today's Bookings</p>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card bg-danger text-white">
            <div className="card-body text-center">
              <h3>280</h3>
              <p>Available Seats</p>
            </div>
          </div>
        </div>

      </div>

      <hr />

      <h3 className="mb-3">
        Temple Slot Management
      </h3>

      <table className="table table-bordered table-striped">

        <thead className="table-dark">

          <tr>
            <th>Temple</th>
            <th>Total Slots</th>
            <th>Booked</th>
            <th>Available</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          <tr>
            <td>Tirumala Temple</td>
            <td>60</td>
            <td>45</td>
            <td>15</td>
            <td>
              <button className="btn btn-primary btn-sm">
                Manage
              </button>
            </td>
          </tr>

          <tr>
            <td>Srisailam Temple</td>
            <td>40</td>
            <td>22</td>
            <td>18</td>
            <td>
              <button className="btn btn-primary btn-sm">
                Manage
              </button>
            </td>
          </tr>

          <tr>
            <td>Kanaka Durga Temple</td>
            <td>20</td>
            <td>10</td>
            <td>10</td>
            <td>
              <button className="btn btn-primary btn-sm">
                Manage
              </button>
            </td>
          </tr>

        </tbody>

      </table>

    </div>
  );
}

export default OrganizerDashboard;