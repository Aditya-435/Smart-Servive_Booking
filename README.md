# Smart Service Booking

## Prerequisites

- Node.js 18 or later
- npm
- MongoDB instance (local or MongoDB Atlas)

## Installation

1. Extract the project archive and open a terminal in the project root.
2. Install backend and frontend dependencies:

   ```bash
   npm run install:all
   ```

3. Create `backend/.env` using `backend/.env.example` and set `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `PORT`, `NODE_ENV`, and `CLIENT_URL`.
4. Create `frontend/.env` using `frontend/.env.example`. Set `VITE_API_URL=/api` for local development.
5. Start the backend in one terminal:

   ```bash
   npm run dev:api
   ```

6. Start the frontend in another terminal:

   ```bash
   npm run dev:web
   ```

7. Open the local URL printed by Vite in your browser.

## Initial Data

To populate the database with the sample service and booking data, run this command from the project root:

```bash
npm run seed
```

The seed command clears the existing users, services, and bookings collections before inserting sample data. Back up any data you need before running it.

## Admin Account Setup

Register an account through the application. To grant that account administrator access, update its `role` field from `customer` to `admin` in the MongoDB `users` collection. No administrator credentials are included in the project.
