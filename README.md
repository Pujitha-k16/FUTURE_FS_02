# FUTURE_FS_02 - Client Lead Management System (Mini CRM)

## 📌 Project Overview

This project is a **Client Lead Management System (Mini CRM)** built as part of my Full Stack Web Development internship.

The application allows businesses or individuals to manage client leads efficiently by storing lead details, updating their status, and tracking follow-ups using notes.

It simulates a real-world system used by companies to manage potential clients.

---

## 🚀 Features

### 🔹 Lead Management

* Add new leads (Name, Email)
* View all leads in a structured dashboard

### 🔹 Status Tracking

* Update lead status:

  * New
  * Contacted
  * Converted

### 🔹 Notes & Follow-ups

* Add notes for each lead
* Helps in tracking communication and follow-ups

### 🔹 Data Operations (CRUD)

* Create leads
* Read (view) leads
* Update lead status & notes
* Delete leads

---

## 🛠️ Tech Stack

### Frontend

* HTML
* CSS
* JavaScript

### Backend

* Node.js
* Express.js

### Database

* MongoDB

---

## 🧱 Project Structure

```
FUTURE_FS_02/
 ├── index.html
 ├── style.css
 ├── script.js
 ├── server.js
 └── package.json
```

---

## ⚙️ How to Run the Project

### 🔹 Step 1: Install Dependencies

```bash
npm install
```

### 🔹 Step 2: Start Backend Server

```bash
node server.js
```

Server will run at:

```
http://localhost:5000
```

### 🔹 Step 3: Open Frontend

* Open `index.html` in your browser

---

## 🌐 API Endpoints

| Method | Endpoint         | Description   |
| ------ | ---------------- | ------------- |
| GET    | /leads           | Get all leads |
| POST   | /leads           | Add new lead  |
| PUT    | /leads/:id       | Update status |
| PUT    | /leads/:id/notes | Update notes  |
| DELETE | /leads/:id       | Delete lead   |

---

## 📷 Output

The application provides a simple dashboard where:

* Leads are displayed in a table
* Status can be updated easily
* Notes can be added for each lead

---

## 💡 Learning Outcomes

Through this project, I learned:

* Full-stack development workflow
* REST API creation using Express.js
* MongoDB database integration
* Handling CRUD operations
* Managing real-world business logic
* Connecting frontend with backend APIs

---

## 🔮 Future Improvements (Optional)

* Admin login system (authentication)
* Search & filter leads
* Pagination for large data
* Deployment (online hosting)

---

## 👩‍💻 Author

**Samudrala Pujitha**
Aspiring Full Stack Developer

---
