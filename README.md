# Insurance Platform - Phase III Full Stack Project

This package combines your **Phase II backend** with a **React Phase III frontend** that is already connected to the backend API structure found in your uploaded project.

It is designed to satisfy the main Phase III requirements from the course specification:
- React frontend integration
- Full frontend-backend connectivity
- Role-based UI behavior
- Production-ready environment configuration and deployment setup

## Project Structure

```txt
insurance-platform-phase3-fullstack/
├── backend/
│   ├── src/
│   ├── .env.example
│   ├── package.json
│   └── README.md
├── frontend/
│   ├── src/
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Backend Setup

```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm run dev
```

Suggested backend `.env`:

```env
PORT=5001
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/insurance_phase2
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_ORIGIN=http://localhost:5173
```

## Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend `.env`:

```env
VITE_API_URL=http://localhost:5001/api
```

## Seeded Demo Accounts

After running `npm run seed` in the backend:

- Admin: `admin@insurance.com` / `Admin123!`
- Agent: `agent@insurance.com` / `Agent123!`
- Customer: `customer@insurance.com` / `Customer123!`

## Frontend Pages Included

### Public
- Login
- Register
- Unauthorized
- Not Found

### Shared authenticated area
- Dashboard
- Profile
- Notifications
- Policy details
- Claim documents

### Customer views
- My Policies
- My Claims
- Submit Claim
- My Payments
- Record Payment

### Agent/Admin views
- All Policies
- Create Policy
- All Claims
- All Payments

### Admin-only
- Manage Users

## Important note

Your backend only exposes `GET /api/users` to the admin role. Because of that:
- the **admin** can fully use user management and customer dropdowns
- the **agent** can still review claims and policies, but may not be able to fetch the user list for customer/agent selection without adding another backend endpoint or changing authorization rules

That is a backend limitation from Phase II, not a frontend bug.

## Deployment

### Backend
Deploy to Render/Railway and set:

```env
MONGO_URI=your_atlas_connection_string
JWT_SECRET=your_secret
JWT_EXPIRES_IN=7d
CLIENT_ORIGIN=https://your-frontend-domain.vercel.app
NODE_ENV=production
```

### Frontend
Deploy to Vercel and set:

```env
VITE_API_URL=https://your-backend-domain.onrender.com/api
```

## Final submission checklist

- Backend runs
- Frontend runs
- Login works
- Role restrictions work
- Claims can be submitted
- Payments can be recorded
- Notifications load
- Policies load by role
- App builds successfully
- README included

