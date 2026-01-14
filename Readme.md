# GigFlow – Freelance Bidding Platform

GigFlow is a MERN stack based freelance marketplace where **clients can post jobs (gigs)** and **freelancers can place bids** on those gigs. The project follows role-based access, authentication, and bidding rules.

---

## 🚀 Tech Stack

### Frontend

* React.js (Vite)
* Axios
* Context API (AuthContext)
* Socket.io-client (for real-time updates)

### Backend

* Node.js
* Express.js
* MongoDB + Mongoose
* JWT Authentication
* Cookie-based auth
* Socket.io

---

## 👥 User Roles

The application supports **two roles**:

1. **Client**

   * Can register and login
   * Can create/post gigs (jobs)
   * Can view bids on their gigs
   * Cannot bid on their own gigs

2. **Freelancer**

   * Can register and login
   * Can view all open gigs
   * Can place bids on gigs
   * Can bid only once per gig

Role is stored in the **User schema** and enforced at API level.

---

## 🔐 Authentication & Authorization

* Authentication is handled using **JWT**
* Token is stored in **HTTP-only cookies**
* Protected routes use `protect` middleware
* `req.userId` is extracted from JWT and used across controllers

### Auth Middleware (`auth.middleware.js`)

* Verifies JWT token from cookies
* Blocks unauthenticated access
* Attaches `req.userId`

---

## 📦 Database Models

### User Model

* name
* email
* password (hashed)


### Gig Model

* title
* description
* budget
* status (`open`, `closed`,`pending`)
* ownerId (Client)
* createdAt

### Bid Model

* gigId
* freelancerId
* price
* message
* createdAt

---

## 🔗 API Routes

### Auth Routes

* `POST /api/auth/register`
* `POST /api/auth/login`

### Gig Routes

* `GET /api/gigs` → Public (list & search open gigs)
* `POST /api/gigs` → Protected (Client only)

### Bid Routes

* `POST /api/bids` → Protected (Freelancer only)

---

## 🧠 Business Rules

* Only authenticated users can create gigs or submit bids
* Only **clients** can create gigs
* Only **freelancers** can submit bids
* Freelancer **cannot bid on own gig**
* Freelancer **cannot bid more than once** on the same gig
* Bidding allowed only if gig status is `open`

---

## ⚙️ Environment Variables

Create a `.env` file in backend root:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

---

## ▶️ Run Project Locally

### Backend

```bash
npm install
npm run dev
```

### Frontend

```bash
npm install
npm run dev
```

---

## 📌 Project Status

* Core functionality implemented
* Authentication & role-based access working
* Bidding logic enforced as per requirements
* Ready for testing and further enhancements

---

## ✨ Future Enhancements

* Bid acceptance & gig closing
* Chat between client & freelancer
* Notifications
* Admin dashboard

