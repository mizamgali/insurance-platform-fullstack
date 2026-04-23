# Quick Postman Requests

## Register customer
POST http://localhost:5001/api/auth/register

## Login admin
POST http://localhost:5001/api/auth/login
{
  "email": "admin@insurance.com",
  "password": "Admin123!"
}

## Login agent
POST http://localhost:5001/api/auth/login
{
  "email": "agent@insurance.com",
  "password": "Agent123!"
}

## Login customer
POST http://localhost:5001/api/auth/login
{
  "email": "customer@insurance.com",
  "password": "Customer123!"
}
 