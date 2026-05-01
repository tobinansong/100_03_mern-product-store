# Product Store - MERN Crash Course

A full-stack product management application built with the MERN stack (MongoDB, Express, React, Node.js). Users can create, view, edit, and delete products with a clean, responsive UI that supports light and dark themes.

## Tech Stack

**Frontend:** React 18, Vite, Chakra UI, React Router, Zustand, Framer Motion

**Backend:** Node.js, Express, Mongoose

**Database:** MongoDB Atlas

## Project Structure

```
mern-crash-course/
├── backend/
│   ├── config/db.js                 # MongoDB connection
│   ├── models/product.model.js      # Product schema
│   ├── routes/product.route.js      # API routes
│   ├── controller/product.controller.js  # Route handlers
│   └── server.js                    # Express entry point
├── frontend/mern-crash-course/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── pages/
│   │   │       ├── Homepage.jsx
│   │   │       └── CreatePage.jsx
│   │   ├── store/product.store.js   # Zustand state management
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── .env
└── package.json
```

## Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB Atlas account (or local MongoDB instance)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd mern-crash-course
   ```

2. Install backend dependencies:
   ```bash
   npm install
   ```

3. Install frontend dependencies:
   ```bash
   cd frontend/mern-crash-course
   npm install
   cd ../..
   ```

4. Create a `.env` file in the root directory:
   ```env
   MONGO_URI=your_mongodb_connection_string
   PORT=5001
   ```

### Running the App

**Development (backend only):**
```bash
npm run dev
```

**Development (frontend only):**
```bash
cd frontend/mern-crash-course
npm run dev
```

Run both the backend (port 5001) and frontend dev server (port 5173) simultaneously for full-stack development. The Vite dev server proxies `/api` requests to the backend.

**Production:**
```bash
npm run build
npm start
```

## API Endpoints

All routes are prefixed with `/api/products`.

| Method | Endpoint              | Description          |
|--------|-----------------------|----------------------|
| GET    | `/api/products`       | Get all products     |
| POST   | `/api/products`       | Create a product     |
| PUT    | `/api/products/:id`   | Update a product     |
| DELETE | `/api/products/:id`   | Delete a product     |

### Product Schema

| Field       | Type   | Required |
|-------------|--------|----------|
| name        | String | Yes      |
| price       | Number | Yes      |
| image       | String | Yes      |
| description | String | No       |

## Features

- Full CRUD operations for products
- Responsive grid layout (1/2/3 columns based on screen size)
- Light and dark mode toggle
- Toast notifications for user feedback
- Animated UI with Framer Motion
- Client and server-side validation
