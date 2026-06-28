# NexVihara - User Management Dashboard

NexVihara is a premium, glassmorphic, and ultra-responsive User Management Dashboard web application. Built using **React**, **Vite**, and **Vanilla CSS**, it interfaces with the JSONPlaceholder REST API to allow administrators to view, add, edit, and delete user profiles, while simulating complete CRUD state updates.

---

## 🚀 Key Features

* **Complete CRUD Interface**: Fetch, search, sort, filter, add, edit, and delete user profiles.
* **Granular Multi-Field Filters**: Pop-up panel supporting compound filter queries (First Name, Last Name, Email, Department).
* **Robust Form Validation**: Comprehensive client-side checks for required fields, min-character lengths, invalid symbols, and email regex, with dynamic input-focus highlighting.
* **Persistent Local-State Sync**: Combines remote data with a synchronized `LocalStorage` state to simulate additions, modifications, and deletions in a realistic manner.
* **Aesthetic & Responsive Styling**:
  * Harmonious HSL color palettes with a modern Glassmorphism theme.
  * A seamless **Dark Mode/Light Mode** theme toggle.
  * Mobile responsiveness that transitions the desktop grid table into beautiful, readable card segments on small viewports.
  * Subtle micro-animations (scale-up modal entry, fade-in alert toast, slide-up skeletons).
* **Sorting & Pagination**: Custom sorted column headers (ascending/descending indicator animations) and limit controls (10, 25, 50, 100).
* **Comprehensive Testing**: Automated unit and integration testing using **Vitest** and **React Testing Library** (jsdom).

---

## 📁 Directory Structure

```
c:\Users\ithar\OneDrive\Desktop\Tacnique Assigment\
├── src/
│   ├── components/         # Modular UI Components
│   │   ├── FilterPopup.jsx     # Granular popup filters
│   │   ├── Toast.jsx           # Floating status notification alerts
│   │   ├── UserFormModal.jsx   # Form modal for Add & Edit operations
│   │   └── UserTable.jsx       # Custom table with mobile card-view media queries
│   ├── services/           # Service Layer
│   │   └── api.js              # REST service for JSONPlaceholder `/users`
│   ├── styles/             # CSS Design System
│   │   └── index.css           # Root styles, theme HSL variables, and animations
│   ├── utils/              # Helper utilities
│   │   └── helpers.js          # Name parser combiners and form validation rules
│   ├── tests/              # Testing suite
│   │   ├── setup.js            # Vitest DOM configuration
│   │   ├── App.test.jsx        # Dashboard integration flows
│   │   ├── UserFormModal.test.jsx # Form interaction & validation errors
│   │   └── validation.test.js  # Independent validation helpers tests
│   ├── App.jsx             # Parent dashboard state controller
│   └── main.jsx            # Application mount point
├── index.html              # Main page scaffolding (Inter/Outfit Google Fonts, SEO meta)
├── vite.config.js          # Vite React plugin & Vitest environment
├── package.json            # NPM dependencies & test/build scripts
└── README.md               # Setup walkthrough and project documentation
```

---

## 🛠️ Setup & Running Instructions

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### 1. Install Dependencies
In the root directory, run:
```bash
npm install
```

### 2. Run the Development Server
Launch the local development environment:
```bash
npm run dev
```
Open your browser and navigate to the local address outputted in your console (usually `http://localhost:5173`).

### 3. Run the Test Suites
Execute all unit and integration tests:
```bash
npm run test
```

### 4. Build for Production
Verify typescript compliance and compile the application:
```bash
npm run build
```

---

## 📝 Design Assumptions & Strategy

1. **API Intercepting & Persistence**: JSONPlaceholder is a static mock API. Post, Put, and Delete operations return mock HTTP success status codes but will not modify remote data. To create a working dashboard, successful API actions update a local list in React state, which is cached to `LocalStorage`.
2. **Schema Translation**: The remote API contains full names (`name`) and nested company details (`company.name`). To display separate first name, last name, and department details:
   - `name` is parsed by splitting on the first whitespace separator.
   - `company.name` maps directly to the user's `Department`.
   - Creating or editing a user maps these back into the payload body expected by the backend.

---

## 🧠 Development Challenges & Reflections

### 1. Read-Only Backend Synchronization
* *Challenge*: Standard applications depend on a persistent database. Modifying or deleting a user, or adding a new record, would disappear upon page refresh.
* *Solution*: Created a hybrid state-caching mechanism. Upon the first application mount, it checks `LocalStorage`. If empty, it pulls from the API, transforms the structure, and commits to cache. Subsequent updates (Add/Edit/Delete) update state and local cache, making the dashboard behave like a full-scale persistent CRUD system.

### 2. Desktop Tables on Small Screen Widths
* *Challenge*: Standard HTML tables with many columns (ID, First Name, Last Name, Email, Department, Actions) either overflow off-screen or squeeze column data on mobile.
* *Solution*: Implemented custom CSS media queries that convert table rows (`<tr>`) and cells (`<td>`) to block elements on viewports smaller than `768px`. The table headers are hidden, and each block cell renders its attribute `data-label` on the left and value on the right, turning rows into responsive vertical card components.

---

## 🔮 Future Improvements (Given More Time)

If allotted more development time, I would implement:
1. **Full Backend Support**: Build a lightweight Node/Express/MongoDB service to replace JSONPlaceholder.
2. **Infinite Scrolling option**: Provide a toggle option in the settings to switch from paginated views to infinite scroll.
3. **Advanced Audit Trails**: A panel showing histories of actions made during the session (e.g., "User John Doe created at 12:40").
4. **Framer Motion Integration**: Add fluid transitions for modal overlays, card switches, and list entry items.
