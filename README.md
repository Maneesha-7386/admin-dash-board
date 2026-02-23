# 🛡️ Admin Dashboard

A fully responsive **React Admin Dashboard** built with Vite, featuring authentication, data visualization, and CRUD operations for managing users, products, and settings.

🔗 **Live Demo:** [https://admin-dash-board-1-2-3-4.netlify.app/#/login](https://admin-dash-board-1-2-3-4.netlify.app/#/login)

---

## 📸 Features

- 🔐 **Authentication** — Login page with protected routes
- 📊 **Dashboard** — Overview with charts and key metrics using Recharts
- 👥 **Users Management** — View and manage user data
- 📦 **Products Management** — Browse, search, and edit products
- ⚙️ **Settings** — Application settings panel
- 🌙 **Responsive Design** — Fully mobile-friendly layout

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI Library |
| Vite | Build Tool |
| React Router v7 | Client-side Routing (HashRouter) |
| Recharts | Data Visualization |
| CSS Modules | Styling |

---

## 📁 Project Structure

```
src/
├── components/        # Reusable components (Navbar, Sidebar, ProtectedRoute)
├── context/           # React Context for global state (Auth, Theme)
├── data/              # Mock/static data
├── pages/             # Page components
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── Users.jsx
│   ├── Products.jsx
│   └── Settings.jsx
├── App.jsx
└── main.jsx
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/Maneesha-7386/admin-dash-board.git

# Navigate to project folder
cd admin-dash-board

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
npm run build
```

---

## 🔑 Login Credentials (Demo)

| Field    | Value     |
|----------|-----------|
| Username | `admin`   |
| Password | `admin123`|

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Made with ❤️ by Maneesha
