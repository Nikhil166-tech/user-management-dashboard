# User Management Dashboard

A modern, responsive User Management Dashboard built with **React**, **Vite**, and **Vanilla CSS**. The application integrates with the **JSONPlaceholder REST API** to perform user management operations while simulating complete CRUD functionality using local state and LocalStorage.

---

# 🚀 Features

* Complete CRUD Interface (View, Add, Edit, Delete)
* Search users by name, email, or department
* Sort users by different fields
* Multi-field Filter Popup
* Pagination with 10, 25, 50, and 100 records per page
* Client-side Form Validation
* Error Handling for failed API requests
* LocalStorage synchronization for persistent mock CRUD operations
* Responsive Design (Desktop & Mobile)
* Dark/Light Theme
* Unit & Integration Testing using Vitest and React Testing Library

---

# 🌐 API Used

**JSONPlaceholder REST API**

Endpoint:

```
https://jsonplaceholder.typicode.com/users
```

Since JSONPlaceholder is a mock API, POST, PUT, and DELETE requests return successful responses without permanently updating server data. The application simulates persistence using React state and LocalStorage.

---

# ✅ Assignment Requirements

* ✔ Display Users
* ✔ Add User
* ✔ Edit User
* ✔ Delete User
* ✔ Search
* ✔ Sorting
* ✔ Multi-field Filter
* ✔ Pagination (10, 25, 50, 100)
* ✔ Responsive UI
* ✔ Client-side Validation
* ✔ Error Handling
* ✔ LocalStorage Persistence
* ✔ Unit & Integration Tests

---

# 📁 Project Structure

```
user-management-dashboard/
├── src/
│   ├── components/
│   │   ├── FilterPopup.jsx
│   │   ├── Toast.jsx
│   │   ├── UserFormModal.jsx
│   │   └── UserTable.jsx
│   ├── services/
│   │   └── api.js
│   ├── styles/
│   │   └── index.css
│   ├── utils/
│   │   └── helpers.js
│   ├── tests/
│   │   ├── setup.js
│   │   ├── App.test.jsx
│   │   ├── UserFormModal.test.jsx
│   │   └── validation.test.js
│   ├── App.jsx
│   └── main.jsx
├── public/
├── index.html
├── package.json
├── vite.config.js
├── README.md
```

---

# 🛠️ Setup & Run Instructions

## Prerequisites

* Node.js (v18 or later)
* npm

## Install Dependencies

```bash
npm install
```

## Run the Development Server

```bash
npm run dev
```

Open the application in your browser using the local URL displayed in the terminal (typically `http://localhost:5173`).

## Run Tests

```bash
npm run test
```

## Build for Production

```bash
npm run build
```

---

# 📝 Design Assumptions

### API Persistence

JSONPlaceholder does not permanently store POST, PUT, or DELETE operations. Therefore, the application synchronizes successful API responses with LocalStorage to simulate persistent CRUD functionality.

### User Data Mapping

The API provides a single `name` field and nested `company.name`.

The application:

* Splits `name` into First Name and Last Name.
* Maps `company.name` to Department.
* Reconstructs the payload during Create and Update operations.

---

# 🧠 Development Challenges & Reflections

## 1. Mock Backend Persistence

**Challenge**

JSONPlaceholder does not permanently save newly created, updated, or deleted users.

**Solution**

Implemented a hybrid persistence layer using React state and LocalStorage. The application initially fetches users from the API and stores them locally. All subsequent CRUD operations update both the application state and LocalStorage, providing a realistic user experience.

---

## 2. Responsive Data Table

**Challenge**

Displaying multiple table columns on mobile devices caused layout issues and poor readability.

**Solution**

Implemented responsive CSS that transforms table rows into stacked card layouts for smaller screens. This improves readability while preserving all user information.

---

# 🔮 Future Improvements

Given additional development time, the following enhancements would be implemented:

* Replace JSONPlaceholder with a real backend (Node.js + Express + PostgreSQL/MongoDB)
* Add authentication and role-based authorization
* Support Infinite Scrolling alongside pagination
* Add audit logs for CRUD operations
* Export users to CSV or Excel
* Improve animations using Framer Motion
* Add advanced filtering and saved filter presets

---

# 📄 License

This project was developed as part of a Frontend Technical Assessment.
