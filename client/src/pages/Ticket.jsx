import { useLocation, useNavigate } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";
import { useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

function Ticket() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const ticketRef = useRef();

  if (!state) {
    return (
      <div className="container mt-5 text-center">
        <h3>No Ticket Found</h3>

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
    bookingStatus,
    paymentStatus,
  } = state;

  const ticketNumber =
    "DE-" + bookingId.substring(0, 8).toUpperCase();

  const qrData = JSON.stringify({
    bookingId,
    devoteeName,
    email,
    temple,
    persons,
    amount: totalAmount,
  });

  const downloadPDF = async () => {
    const canvas = await html2canvas(ticketRef.current);

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const width = 190;

    const height = (canvas.height * width) / canvas.width;

    pdf.addImage(imgData, "PNG", 10, 10, width, height);

    pdf.save(`DarshanEase_Ticket_${ticketNumber}.pdf`);
  };

  return (
    <div
      className="container my-5"
      style={{ maxWidth: "850px" }}
    >
      <div
        ref={ticketRef}
        className="card shadow-lg border-0"
      >
        <div className="card-header bg-success text-white text-center py-4">
          <h1>🛕 DarshanEase</h1>

          <h5>Temple Darshan Booking System</h5>

          <p className="mb-0">
            Electronic Darshan Ticket
          </p>
        </div>

        <div className="card-body p-4">
          <div className="row">
            <div className="col-md-8">

              <table className="table table-bordered">

                <tbody>

                  <tr>
                    <th width="35%">Ticket Number</th>
                    <td>{ticketNumber}</td>
                  </tr>

                  <tr>
                    <th>Booking ID</th>
                    <td>{bookingId}</td>
                  </tr>

                  <tr>
                    <th>Temple</th>
                    <td>{temple}</td>
                  </tr>

                  <tr>
                    <th>Devotee Name</th>
                    <td>{devoteeName}</td>
                  </tr>

                  <tr>
                    <th>Email</th>
                    <td>{email}</td>
                  </tr>

                  <tr>
                    <th>Date</th>
                    <td>{slot?.date}</td>
                  </tr>

                  <tr>
                    <th>Time</th>
                    <td>
                      {slot?.startTime} - {slot?.endTime}
                    </td>
                  </tr>

                  <tr>
                    <th>Reporting Time</th>
                    <td>30 Minutes Before Darshan</td>
                  </tr>

                  <tr>
                    <th>Persons</th>
                    <td>{persons}</td>
                  </tr>

                  <tr>
                    <th>Total Amount</th>
                    <td>₹{totalAmount}</td>
                  </tr>

                  <tr>
                    <th>Booking Status</th>
                    <td>
                      <span className="badge bg-success">
                        {bookingStatus}
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <th>Payment Status</th>
                    <td>
                      <span className="badge bg-warning text-dark">
                        {paymentStatus}
                      </span>
                    </td>
                  </tr>

                </tbody>
              </table>
            </div>

            <div className="col-md-4 text-center">

              <QRCodeCanvas
                value={qrData}
                size={180}
              />

              <h6 className="mt-3">
                Scan to Verify Ticket
              </h6>

            </div>
          </div>

          <div className="alert alert-warning mt-4">

            <h5>Instructions</h5>

            <ul className="mb-0">

              <li>Carry a valid Government ID Proof.</li>

              <li>Reach the temple 30 minutes before your reporting time.</li>

              <li>Present this QR Code at the entrance.</li>

              <li>Mobile screenshot of this ticket is accepted.</li>

              <li>Please follow temple dress code and rules.</li>

            </ul>

          </div>

          <div className="text-center mt-4">

            <button
              className="btn btn-success me-2"
              onClick={() => window.print()}
            >
              🖨 Print Ticket
            </button>

            <button
              className="btn btn-primary me-2"
              onClick={downloadPDF}
            >
              📄 Download PDF
            </button>

            <button
              className="btn btn-secondary"
              onClick={() => navigate("/booking-history")}
            >
              Booking History
            </button>

          </div>

          <hr />

          <div className="text-center text-muted">

            <h6>Generated by DarshanEase</h6>

            <small>
              © 2026 Temple Darshan Booking System
            </small>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Ticket;