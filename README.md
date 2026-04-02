# Finance Dashboard Backend

## 📌 Overview
This is a backend system for managing financial records with role-based access control and dashboard analytics.

## 🚀 Features
- User roles: Viewer, Analyst, Admin
- CRUD operations for financial records
- Role-based access control
- Dashboard APIs:
  - Total Income
  - Total Expense
  - Net Balance
  - Category-wise totals

## 🛠️ Tech Stack
- Node.js
- Express.js
- MongoDB (optional / mocked for testing)

## 📂 API Endpoints

### Records
- POST /api/records (Admin only)
- GET /api/records
- PUT /api/records/:id (Admin only)
- DELETE /api/records/:id (Admin only)

### Dashboard
- GET /api/dashboard/income
- GET /api/dashboard/expense
- GET /api/dashboard/balance
- GET /api/dashboard/category

## 🔐 Role Handling
Role is passed in headers: