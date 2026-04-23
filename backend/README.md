Group Members:
Mirshod Gaybullaev  N01731141
Malika Mizamgaliyeva N01737493
Navjot Singh N01746125
Kirtan Vaghela N01742662
Gurpal Singh N01731742

# Insurance Platform - Phase II Backend

This project is a complete **Phase II backend** for the Modern Web Technologies course project. It focuses on **database integration**, **authentication**, **authorization**, **role-based access control**, and **secure backend functionality**.

## Features

- Node.js + Express backend
- MongoDB + Mongoose integration
- JWT-based authentication
- Password hashing with bcryptjs
- Role-based authorization for `customer`, `agent`, and `admin`
- Centralized error handling
- Minimum 6 MongoDB collections
- More than 10 RESTful API endpoints
- Protected routes and backend-enforced business rules

## Collections

1. Users
2. Policies
3. Claims
4. Payments
5. Documents
6. Notifications

## Project Structure

```txt
insurance-platform-phase2-backend/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seeders/
│   ├── utils/
│   ├── app.js
│   └── server.js
├── .env.example
├── package.json
└── README.md
```

## Setup Instructions

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env` and update the values.

```bash
cp .env.example .env
```

Example:

```env
PORT=5001
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/insurance_phase2
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_ORIGIN=http://localhost:3000
```

### 3. Start MongoDB

Make sure MongoDB is running locally, or replace `MONGO_URI` with your MongoDB Atlas connection string.

### 4. Seed demo data (optional)

```bash
npm run seed
```

Demo accounts after seeding:

- **Admin**: `admin@insurance.com` / `Admin123!`
- **Agent**: `agent@insurance.com` / `Agent123!`
- **Customer**: `customer@insurance.com` / `Customer123!`

### 5. Run the server

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

Server base URL:

```txt
http://localhost:5001
```

## API Endpoints

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Users

- `GET /api/users`
- `PATCH /api/users/:id/role`
- `PATCH /api/users/:id/status`

### Policies

- `POST /api/policies`
- `GET /api/policies`
- `GET /api/policies/my`
- `GET /api/policies/:id`
- `PUT /api/policies/:id`

### Claims

- `POST /api/claims`
- `GET /api/claims`
- `GET /api/claims/my`
- `PATCH /api/claims/:id/status`

### Payments

- `POST /api/payments`
- `GET /api/payments`
- `GET /api/payments/my`

### Documents

- `POST /api/documents`
- `GET /api/documents/claim/:claimId`

### Notifications

- `GET /api/notifications/my`
- `PATCH /api/notifications/:id/read`

## Authorization Rules

### Customer
- Register and login
- View only own policies
- Create and view only own claims
- Pay only for own policy
- Upload documents for own claims
- View only own notifications

### Agent
- View all policies
- View all claims
- Update claim status
- View all payments
- Create and update policies

### Admin
- Full administrative access
- Manage user roles and account status
- Create and update policies
- View all claims and payments

## Sample JSON Requests

### Register

```json
{
  "fullName": "Malika Yusuf",
  "email": "malika@example.com",
  "password": "Password123!",
  "phone": "1234567890",
  "address": "Toronto, ON"
}
```

### Login

```json
{
  "email": "admin@insurance.com",
  "password": "Admin123!"
}
```

### Create Policy

```json
{
  "policyNumber": "POL-2001",
  "customer": "CUSTOMER_OBJECT_ID",
  "type": "auto",
  "coverageAmount": 75000,
  "premium": 300,
  "status": "active",
  "startDate": "2026-04-01",
  "endDate": "2027-03-31",
  "notes": "New auto policy"
}
```

### Create Claim

```json
{
  "claimNumber": "CLM-2001",
  "policy": "POLICY_OBJECT_ID",
  "description": "Windshield damage due to road debris",
  "incidentDate": "2026-04-10",
  "amountRequested": 900
}
```

## Postman Testing Order

1. Seed demo data
2. Login as admin
3. Get all users
4. Create a policy for customer
5. Login as customer
6. View own policies
7. Create claim
8. Login as agent or admin
9. Update claim status
10. Check notifications

## Notes

- This project uses embedded backend authentication with JWT.
- Business rules are enforced in the backend, not in the frontend.
- Unauthorized actions return `401` or `403` responses.
- Invalid routes return `404`.

