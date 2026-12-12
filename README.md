# AnnSetu — Food Waste Management & Redistribution Platform

> **Academic Project Capstone**  
> An end-to-end, real-time web application connecting restaurants, hostel messes, banquet halls, and food providers with verified NGOs and volunteer groups to eliminate food wastage and accelerate hunger relief.

---

## 📌 1. Project Overview & Problem Statement

* **The Problem:** Restaurants, hotels, cafeterias, and hostel messes often prepare surplus edible food that remains unconsumed at the end of service. Due to the lack of timely communication, location-based discovery, and pickup coordination, edible food is discarded while nearby shelters and communities face acute food insecurity.
* **The Solution:** **AnnSetu** provides a centralized, real-time digital pipeline where donors instantly log surplus batches with pickup deadlines, nearby verified NGOs discover batches on an interactive map, and atomic claims prevent double-claiming race conditions.

---

## 🎯 2. UN Sustainable Development Goals (SDGs)

This platform directly contributes to:
* **SDG 2: Zero Hunger** (Target 2.1 — universal access to safe, nutritious food).
* **SDG 12: Responsible Consumption and Production** (Target 12.3 — halving per capita global food waste).

---

## 🛠️ 3. Technology Stack

| Layer | Technology | Purpose & Justification |
| :--- | :--- | :--- |
| **Frontend** | **React.js 18 + Vite** | High-performance single page application with component reusability. |
| **Styling** | **Tailwind CSS v4** | Utility-first responsive design for mobile and desktop screens. |
| **Icons** | **Lucide React** | Clean, lightweight icon suite. |
| **Interactive Map** | **Leaflet.js + OpenStreetMap** | Open-source, free geospatial visualization without API key billing barriers. |
| **Backend Runtime**| **Node.js + Express.js** | Non-blocking event-driven REST API server. |
| **Real-Time Stream**| **Socket.io** | Bi-directional WebSocket communication for live donation alerts. |
| **Database** | **MongoDB (Mongoose ODM)** | Native `2dsphere` GeoJSON indexing for radius proximity searches. |
| **Authentication** | **JWT (JSON Web Tokens) + bcryptjs** | Stateless role-based access control (Donor, NGO, Administrator). |

---

## 🏛️ 4. System Architecture & Modules

```
                    ┌──────────────────────────────────────────┐
                    │               Web Client                 │
                    │      (React + Leaflet + Socket.io)       │
                    └─────────────────────┬────────────────────┘
                                          │ HTTP REST / WebSocket
                                          ▼
                    ┌──────────────────────────────────────────┐
                    │          Express Backend Server          │
                    │   JWT Auth • Concurrency Guard • Events  │
                    └─────────────────────┬────────────────────┘
                                          │ Mongoose ODM
                                          ▼
                    ┌──────────────────────────────────────────┐
                    │             MongoDB Database             │
                    │   Users • Donations (GeoJSON) • Claims   │
                    └──────────────────────────────────────────┘
```

### Module Descriptions:
1. **Authentication & Authorization Module:**
   * Secure registration and login with bcrypt password hashing (salt rounds: 10).
   * JWT tokens stored with role validation (`donor`, `ngo`, `admin`).
2. **Donor Module:**
   * Report surplus batches: title, category, dietary type, quantity, preparation time, and strict collection deadline.
   * View live handover verification OTP codes for arrived volunteers.
3. **NGO & Volunteer Module:**
   * Browse food pins on the interactive map with custom color-coded indicators.
   * Concurrency-safe atomic claim locking.
   * Multi-stage status tracker: `CLAIMED` ➔ `PICKED_UP` ➔ `DISTRIBUTED`.
   * Log distribution impact (headcount served and shelter notes).
4. **Administrator Module:**
   * Platform-wide impact metrics (food rescued, people nourished, active stakeholders).
   * Stakeholder management table with NGO verification toggle (`isVerified`).
   * Audit trail of all donation listings and status history.

---

## ⚡ 5. Key Engineering Highlights (Viva Preparation)

### A. Concurrency-Safe Atomic Claim Locking
* **Question:** *What happens if two NGOs click "Claim" at the exact same millisecond?*
* **Solution:** Instead of a traditional read-then-write (which creates race conditions), AnnSetu executes a single atomic MongoDB query:
  ```javascript
  const claimed = await Donation.findOneAndUpdate(
    { _id: donationId, status: 'AVAILABLE' }, // Only matches if currently available
    { $set: { status: 'CLAIMED', claimedBy: ngoId, claimedAt: new Date() } },
    { new: true }
  );
  if (!claimed) {
    return res.status(409).json({ message: "Already claimed by another organization." });
  }
  ```

### B. Built-In Geospatial Indexing (GeoJSON)
* Locations are stored in standard GeoJSON `Point` format: `[longitude, latitude]`.
* Indexed with a `2dsphere` index to enable `$near` radius filtering for nearby NGOs.

### C. Zero-Config Local Execution (Embedded MongoDB)
* The backend includes an automated fallback to an embedded in-memory MongoDB instance. It automatically seeds test data if no local or Atlas MongoDB is detected, enabling instant lab execution.

---

## 📡 6. REST API Reference

### Authentication (`/api/auth`)
* `POST /api/auth/register` — Register donor, NGO, or administrator.
* `POST /api/auth/login` — Authenticate credentials and return JWT.
* `GET /api/auth/me` — Retrieve authenticated profile.

### Donations (`/api/donations`)
* `GET /api/donations` — Retrieve donations with optional category & proximity filters.
* `POST /api/donations` — Publish a surplus donation (*Donor/Admin only*).
* `GET /api/donations/:id` — Detailed donation metadata.
* `PUT /api/donations/:id/claim` — Atomically claim an available batch (*NGO/Admin only*).
* `PUT /api/donations/:id/status` — Advance status to `PICKED_UP` or `DISTRIBUTED`.
* `GET /api/donations/my-donations` — Listings created by authenticated donor.
* `GET /api/donations/my-claims` — Pickups claimed by authenticated NGO.

### Administration (`/api/admin`)
* `GET /api/admin/stats` — Platform impact counters and category breakdown.
* `GET /api/admin/users` — Directory of registered users and organizations.
* `PUT /api/admin/users/:id/verify` — Toggle NGO verification status.

---

## 📂 7. Project Directory Structure

```
food-waste-management-platform/
├── README.md                      # Comprehensive project documentation
├── backend/
│   ├── package.json
│   └── src/
│       ├── config/db.js           # Database connection & memory fallback
│       ├── controllers/           # authController, donationController, adminController
│       ├── middleware/auth.js     # JWT guard & role authorization
│       ├── models/                # User.js, Donation.js
│       ├── routes/                # authRoutes, donationRoutes, adminRoutes
│       ├── seed.js                # Realistic sample seeder script
│       └── server.js              # Express app & Socket.io server
└── frontend/
    ├── package.json
    ├── vite.config.js             # Vite proxy configuration
    ├── index.html                 # Leaflet CSS and HTML shell
    └── src/
        ├── App.jsx                # Router & role-based route guards
        ├── main.jsx               # Entry point
        ├── index.css              # Tailwind styles & Leaflet rules
        ├── components/
        │   ├── Navbar.jsx         # Navigation bar & 1-click demo switcher
        │   ├── FoodMap.jsx        # Leaflet interactive map component
        │   └── LiveToast.jsx      # Real-time WebSocket popup toast
        ├── context/
        │   ├── AuthContext.jsx    # Session & demo user state
        │   └── SocketContext.jsx  # WebSocket event subscription
        └── pages/
            ├── Home.jsx           # Landing page & SDG impact metrics
            ├── DonationsFeed.jsx  # Split-view Map & Filterable Listings
            ├── PostDonation.jsx   # Surplus food reporting form
            ├── MyDonations.jsx    # Donor active listings & OTP codes
            ├── NgoDashboard.jsx   # Claimed pickups & distribution logging
            ├── AdminDashboard.jsx # Stakeholder directory & analytics
            └── AuthPage.jsx       # Sign in / Register with demo buttons
```

---

## 🚀 8. Setup & Execution Instructions

### Prerequisites
* **Node.js** (v18.0.0 or higher)
* **npm** (v9.0.0 or higher)

### Step 1: Clone or Navigate to the Project
```bash
cd ~/Desktop/food-waste-management-platform
```

### Step 2: Start the Backend Server
```bash
cd backend
npm install
npm run dev
```
*Backend runs on `http://localhost:5000`.*

### Step 3: Start the Frontend Application
Open a new terminal window:
```bash
cd ~/Desktop/food-waste-management-platform/frontend
npm install
npm run dev
```
*Frontend runs on `http://localhost:5173`.*

---

## 🔑 9. Pre-Configured Demo Credentials

The application includes pre-seeded demo accounts. You can log in using these credentials or use the **"Demo Role"** switcher in the top navigation bar:

| Role | Email | Password | Organization / Purpose |
| :--- | :--- | :--- | :--- |
| **Administrator** | `admin@foodbridge.org` | `adminpassword123` | Platform HQ (Oversight & Verification) |
| **Food Donor** | `donor@kanpurbanquets.com` | `donorpassword123` | Grand Horizon Banquet & Catering |
| **Relief NGO** | `contact@kanpurcare.org` | `ngopassword123` | Feeding Hands Welfare Foundation |
| **Hostel Mess (Donor)** | `mess@iikhostel.edu` | `donorpassword123` | City Engineering College Central Mess |
| **Volunteer (NGO)** | `volunteer@awadhshare.org` | `ngopassword123` | City Hunger Relief Volunteers |

---

## 🔮 10. Future Enhancements

* **AI-Based Surplus Prediction:** Forecasting surplus quantities based on historical weekday/weekend dining trends.
* **Route Optimization:** Multi-stop pickup route planning for volunteer vans using TSP algorithms.
* **Mobile Apps:** React Native or Flutter companion applications with push notifications and GPS tracking.
* **Automated QR Verification:** Scannable dynamic QR codes on food containers for contactless handover.
