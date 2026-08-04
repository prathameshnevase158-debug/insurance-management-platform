#  Insurance Management Platform

A Full Stack Insurance Management Platform built using **React.js, Node.js, Express.js, PostgreSQL and Prisma ORM**.

This application helps insurance companies manage customers, insurance policies, claims, payments, documents and reports from a single dashboard.

---

#  Project Overview
# Project Overview

The Insurance Management Platform is a full-stack web application developed to simplify insurance operations for administrators and customers.

The system provides secure JWT-based authentication, role-based authorization, customer management, policy management, claim processing, premium payment tracking, document management, employee and department management, and a dedicated customer self-service portal.

The project is built using React.js, Node.js, Express.js, PostgreSQL, Prisma ORM, and Tailwind CSS.
---

# Features

## Authentication

- Secure Admin Login
- Secure Customer Login
- JWT Authentication
- Password Hashing using bcrypt
- Change Password
- Protected Routes
- Role Based Authorization

---

## Admin Dashboard

- Total Customers
- Total Policies
- Total Claims
- Total Payments
- Total Documents
- Recent Customers
- Recent Policies
- Recent Claims
- Recent Payments

---

## Customer Management

- Add Customer
- Update Customer
- Delete Customer
- View Customer Details
- Customer History
- Search Customer

---

## Employee Management

- Add Employee
- Update Employee
- Delete Employee
- View Employees

---

## Department Management

- Add Department
- Update Department
- Delete Department

---

## Policy Management

- Create Policy
- Update Policy
- Delete Policy
- Search Policies
- Filter Policies

---

## Claims Management

- Create Claim
- Edit Claim
- Delete Claim
- Approve Claim
- Reject Claim
- Search Claims

---

## Payment Management

- Add Payment
- Update Payment
- Delete Payment
- Payment Status

---

## Document Management

- Upload Documents
- View Documents
- Delete Documents

---

## Reports

- Customer Reports
- Policy Reports
- Claim Reports
- Payment Reports
- Excel Export

---

## Customer Portal

- Customer Dashboard
- View My Policies
- Raise Claim
- View My Claims
- View My Payments
- View My Documents
- Update Profile
- Change Password

---

## API Documentation

- Swagger UI Documentation

---

## Security

- JWT Authentication
- Role Based Authorization
- Password Encryption
- Protected APIs
- Input Validation
---

#  Tech Stack

## Frontend

- React.js
- React Router DOM
- Axios
- Tailwind CSS
- Chart.js

## Backend

- Node.js
- Express.js
- Prisma ORM
- PostgreSQL
- JWT
- Express Validator
- Multer
- Swagger UI
- bcryptjs

---

#  Project Structure

```text
insurance-management-platform
│
├── client
│   ├── public
│   └── src
│       ├── components
│       ├── layouts
│       ├── pages
│       ├── routes
│       ├── services
│       └── App.jsx
│
├── server
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── prisma
│   ├── routes
│   ├── validations
│   ├── uploads
│   └── server.js
│
├── README.md
└── package.json
```

---

#  Installation

## 1. Clone Repository

```bash
git clone https://github.com/your-username/insurance-management-platform.git
```

## 2. Backend Setup

```bash
cd server
npm install
npm run dev
```

## 3. Frontend Setup

```bash
cd client
npm install
npm run dev
```

---

#  Environment Variables

Create a `.env` file inside the **server** folder.

```env
PORT=5000

DATABASE_URL=postgresql://username:password@localhost:5432/insurance_db

JWT_SECRET=insurance_secret_key
```

---

#  Database

Database Used:

- PostgreSQL

ORM:

- Prisma ORM

Main Tables

- Users
- Customers
- Employees
- Departments
- Policies
- Claims
- Premium Payments
- Documents

---

#  API Documentation

Swagger Documentation

```
http://localhost:5000/api-docs
```

---

#  User Roles

## Admin

- Dashboard Access
- Customer Management
- Employee Management
- Department Management
- Policy Management
- Claim Approval
- Payment Management
- Document Management
- Reports
- Swagger API

## Customer

- Customer Dashboard
- View Policies
- Raise Claims
- View Claims
- View Payments
- View Documents
- Update Profile
- Change Password


# Project Screenshots

## Login Page

![Login](./screenshots/login.png)

---

##  Dashboard

![Dashboard](./screenshots/dashboard.png)

---

## Customers

![Customers](./screenshots/customers.png)

---

##  Policies

![Policies](./screenshots/policies.png)

---

##  Claims

![Claims](./screenshots/claims.png)

---

##  Payments

![Payments](./screenshots/payments.png)

---

##  Documents

![Documents](./screenshots/documents.png)

---

##  Reports

![Reports](./screenshots/reports.png)

---

##  Swagger API

### Swagger Home

![Swagger Home](./screenshots/swagger1.png)

### Swagger Endpoints

![Swagger Endpoints](./screenshots/swagger2.png)

# Future Enhancements

- Forgot Password
- Email Notifications
- SMS Notifications
- Policy Renewal
- Policy Expiry Alerts
- Pagination
- Audit Logs
- Dark Mode
---

# Main Modules

- Authentication
- Dashboard
- Customers
- Employees
- Departments
- Policies
- Claims
- Payments
- Documents
- Reports
- Customer Portal
- Swagger API
- Excel Export

---

#  Author

**Prathamesh Nevase**

Full Stack Developer

---

# License

This project is created for educational and internship purposes.

---

#  Thank You

Thank you for visiting this project.

If you like this project, don't forget to ⭐ the repository.