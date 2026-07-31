#  Insurance Management Platform

A Full Stack Insurance Management Platform built using **React.js, Node.js, Express.js, PostgreSQL and Prisma ORM**.

This application helps insurance companies manage customers, insurance policies, claims, payments, documents and reports from a single dashboard.

---

#  Project Overview

The Insurance Management Platform is a secure web application developed for managing the complete insurance workflow.

The system provides role-based authentication and allows administrators and agents to manage customers, policies, claims, payments and uploaded documents.

The application also includes analytics dashboards, PDF report generation and Swagger API documentation.

---

#  Features

##  Authentication

- JWT Authentication
- Secure Login
- Password Hashing using bcrypt
- Role Based Authorization
- Protected Routes

---

##  Dashboard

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

##  Customer Management

- Add Customer
- Update Customer
- Delete Customer
- View Customer Details
- Search Customer

---

##  Policy Management

- Create Policy
- Update Policy
- Delete Policy
- Renew Policy
- Cancel Policy
- Search Policy
- Filter by Status
- Auto Policy Number Generation

---

##  Claims Management

- Create Claim
- Edit Claim
- Delete Claim
- Approve Claim
- Reject Claim
- Search Claims
- Filter Claims

---

##  Payment Management

- Add Payment
- Update Payment
- Delete Payment
- Payment Status
- Search Payments

---

##  Document Management

- Upload Documents
- Download Documents
- Delete Documents
- View Documents

---

##  Reports & Analytics

- Dashboard Analytics
- Charts using Chart.js
- Policy Statistics
- Claim Statistics
- Payment Statistics
- PDF Report Download

---

##  Security

- JWT Authentication
- Password Encryption (bcrypt)
- Protected APIs
- Input Validation
- Role Based Authorization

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

Main Tables:

- Users
- Customers
- Policies
- Claims
- Payments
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
- Policy Management
- Claim Approval / Rejection
- Payment Management
- Document Management
- Reports & Analytics

## Agent

- Customer Management
- Policy Creation
- Claim Creation
- Payment Entry
- Document Upload

---

---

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

#  Future Enhancements

- Email Notifications
- SMS Notifications
- Excel Export
- Pagination
- Audit Logs
- Dark Mode
- Forgot Password
- Profile Management

---

#  Main Modules

- Authentication
- Dashboard
- Customers
- Policies
- Claims
- Payments
- Documents
- Reports
- Swagger APIs
- PDF Reports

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