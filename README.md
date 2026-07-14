# 🛕 DarshanEase: Online Temple Darshan Booking & Donation Platform

DarshanEase is a modern, full-stack web application designed to simplify spiritual journeys for devotees. It enables users to browse temples, book darshan slots, generate electronic tickets with scanable QR codes, and securely donate to temple organizations.

---

## 📂 Project Structure

```
DarshanEase/
├── client/          # React + Vite Frontend
│   ├── src/
│   │   ├── api/     # API layer (Axios config, slot/booking APIs)
│   │   ├── assets/  # Default images and static assets
│   │   ├── components/ # Shared components (Navbar, ProtectedRoutes)
│   │   ├── pages/   # Views (Home, TempleDetails, Booking, Admin, Donations)
│   │   ├── utils/   # Helper functions (URL normalization)
│   │   └── main.jsx # Entrypoint
│   ├── index.html
│   └── package.json
│
└── server/          # Node.js + Express + MongoDB Backend
    ├── config/      # MongoDB connection helper
    ├── controllers/ # Route controller logic (bookings, slots, temples, auth)
    ├── middleware/  # JWT & Admin route guards
    ├── models/      # Mongoose schemas (User, Temple, Slot, Booking, Donation)
    ├── routes/      # Express API endpoints
    ├── services/    # External helper integrations
    ├── server.js    # Entrypoint
    └── package.json
```

---

## ✨ Key Features

### 🌟 Devotee Features
- **Interactive Landing Page**: A premium landing page displaying highlighted pilgrimage destinations, secure donation prompts, and statistics.
- **Temple Directory**: Search and explore detailed profiles of listed temples, including locations, descriptions, and daily operational hours.
- **Darshan Booking & Calendar**: Select specific dates, pricing options, and available seating slots for darshan.
- **Electronic Ticket & QR Code**: Generate digital tickets featuring custom scanable QR verification codes, printable formatting, and PDF downloads.
- **Temple Donations**: Support temple charities using a dedicated donation module with temple selectors, prefilled donor credentials, and receipt logging.

### 🛡️ Administration Features
- **Temple Management**: Full CRUD operations to add, edit, and delete temple entities with automatic image URL optimization.
- **Image URL Normalizer**: Auto-normalizes pasted Google Image search results and Google Drive sharing links into direct rendering links.
- **Real-Time Slot Manager**: Create, list, and delete custom darshan slots per temple specifying date, time window, pricing, and seating capacity.
- **Pilgrim Directory & Excel Download**: View a searchable catalog of registered pilgrims and download full booking records as an Excel-compatible CSV file.

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 19 (Vite)
- **Styling**: Bootstrap 5 + Vanilla CSS (transitions, modern shadows, layout overlaps)
- **Utilities**:
  - `axios` (API requests with automatic JWT headers)
  - `react-icons` (premium graphical icons)
  - `html2canvas` & `jspdf` (PDF generation)
  - `qrcode.react` (client-side QR code canvas)

### Backend
- **Platform**: Node.js + Express
- **Database**: MongoDB + Mongoose ODM
- **Authentication**: JSON Web Tokens (JWT) + Bcryptjs passwords
- **Logging**: Morgan middleware

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16+ recommended)
- [MongoDB](https://www.mongodb.com/) (running locally on default port `27017` or MongoDB Atlas URI)

### Setup & Installation

1. **Clone the Repository** (or open the project directory).

2. **Configure Backend Environment Variables**:
   Create a `.env` file in the `server/` directory:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/darshanease
   JWT_SECRET=your_jwt_secret_key_here
   ```

3. **Install Dependencies & Start the Backend**:
   ```bash
   cd server
   npm install
   npm run dev
   ```
   *The server will start running on `http://localhost:5000`.*

4. **Install Dependencies & Start the Frontend**:
   ```bash
   cd ../client
   npm install
   npm run dev
   ```
   *The client dev server will start. Open `http://localhost:5173` in your browser.*

---

## 👨‍💻 Admin Credentials
To access administrative panels (adding temples, slots, bookings), register a user and update their `role` field directly in the MongoDB `users` collection to `"admin"`.

---

## 👥 Development Team
- **Team Leader**: Vadlamudi Jagadeesh
- **Team Member**: M S Vamsi Krishna
