# GeekStack

GeekStack is a simple full‑stack real‑time chat application built with a Next.js frontend and a Node/Express backend using Socket.IO for real‑time messaging. It includes user registration/login, profile updates, file uploads (stored locally), and message persistence in MongoDB.

**Features**
- **Real-time chat**: Socket.IO-powered messaging between users.
- **Authentication**: Email/password registration and JWT-based login.
- **File uploads**: Attach files/images stored in the `uploads/` folder.
- **Profile management**: Update basic profile and address details.

**Tech Stack**
- **Frontend**: Next.js, React, `socket.io-client`, `axios`.
- **Backend**: Node.js, Express, MongoDB (Mongoose), Socket.IO, `multer` for uploads.

**Repository Layout**
- **[backend](backend)**: Express API and Socket.IO server (see [backend/server.js](backend/server.js#L1-L120)).
- **[frontend](frontend)**: Next.js app (see [frontend/package.json](frontend/package.json#L1-L30)).

**Prerequisites**
- **Node.js** v16+ and **npm** or **yarn**
- A running **MongoDB** instance (local or Atlas)

**Environment**
Create a `.env` file in the `backend` folder with at least the following keys:

```
MONGO_URL=your_mongo_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

Optionally in `frontend`, create a `.env.local` with the API base URL:

```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

**Setup & Run (local)**
- Install backend dependencies and start the server:

```bash
cd backend
npm install
npm start
```

- Install frontend dependencies and start the dev server:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:3000` by default and the backend on `http://localhost:5000` (or the `PORT` you set).

**Notes & Tips**
- API routes are prefixed with `/api` and include authentication endpoints under `/api/auth` and messages under `/api/messages`.
- Uploaded files are served from `/uploads` via the static route in [backend/server.js](backend/server.js#L1-L120).
- JWT secret falls back to a default when not provided; set a strong `JWT_SECRET` in production.

**Testing & Development**
- Use Postman or similar tools to test API endpoints.
- Open browser devtools and check Socket.IO logs for realtime events.

**Deployment**
- Ensure `MONGO_URL` and `JWT_SECRET` are set in your hosting environment.

---

