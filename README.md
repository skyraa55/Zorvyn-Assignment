#  Finance Dashboard Backend

##  Project Overview

This project is a backend system for a finance dashboard that manages users, financial records, and provides summary analytics.

It implements **role-based access control**, ensuring that users can only perform actions permitted by their role.

The system is designed to serve clean and efficient APIs for a frontend dashboard.

---

##  Features

*  JWT Authentication (Login & Register)
*  Role-Based Access Control (Viewer, Analyst, Admin)
*  Financial Records Management (CRUD)
*  Dashboard Summary APIs using MongoDB Aggregation
*  Filtering support (type, category)
*  Validation and error handling

---

##  Roles & Permissions

| Role    | Permissions                          |
| ------- | ------------------------------------ |
| Viewer  | View records                         |
| Analyst | View records + dashboard analytics   |
| Admin   | Full access (CRUD + user management) |

---

##  Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication

---

##  Project Structure

```bash
controllers/
models/
routes/
middleware/
config/
app.js
```

---

##  Installation & Setup

### 1. Clone the repository

```bash
git clone <your-repo-link>
cd finance-dashboard
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env` file

```env
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

### 4. Run the server

```bash
npm start
```

---

##  Authentication APIs

### Register

POST /auth/register

### Login

POST /auth/login

---

##  User Management APIs (Admin only)

### Get All Users

GET /users

### Update User Role

PUT /users/:id/role

### Toggle User Status (Active/Inactive)

PUT /users/:id/status

---

##  Financial Records APIs

### Create Record (Admin)

POST /records

### Get Records (All roles)

GET /records

### Update Record (Admin)

PUT /records/:id

### Delete Record (Admin)

DELETE /records/:id

### Filtering Example

GET /records?type=expense&category=food

---

##  Dashboard APIs

### Get Summary (Admin, Analyst)

GET /dashboard

#### Response:

```json
{
  "totalIncome": 5000,
  "totalExpense": 3000,
  "balance": 2000
}
```

---

### Category Summary (Admin, Analyst)

GET /dashboard/category

#### Response:

```json
[
  { "_id": "food", "totalAmount": 2000 },
  { "_id": "salary", "totalAmount": 5000 }
]
```

---

##  Access Control

Access control is implemented using middleware:

* Only Admin can create/update/delete records
* Analyst can view records and dashboard
* Viewer can only view records

---

##  Validation & Error Handling

* Input validation is applied on required fields
* Proper HTTP status codes are used (400, 401, 403, 500)
* Unauthorized access is restricted

---

##  Database Design

MongoDB is used as a document database.

### User Model

* name
* email
* password
* role
* isActive

### Record Model

* amount
* type (income/expense)
* category
* date
* note
* user reference

---

##  Aggregation Logic

Dashboard analytics are implemented using MongoDB aggregation pipelines:

* Grouping by type → Total income & expense
* Grouping by category → Category-wise totals

---

## Testing

All APIs are tested using Postman.

---

##  Assumptions

* First registered user is assigned as Admin
* Other users are assigned Viewer role by default
* Each record belongs to a specific user

---

##  Future Improvements

* Monthly/Weekly trends API
* Pagination
* Search functionality
* Soft delete support
* Frontend integration

---

##  Author

Gowthami
