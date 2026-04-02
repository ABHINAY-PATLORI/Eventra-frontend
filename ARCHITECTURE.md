# Architecture Overview

## 🏗️ Application Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                       React Application                      │
└─────────────────────────────────────────────────────────────┘
                              │
                ┌─────────────┼─────────────┐
                │             │             │
        ┌───────▼────────┐   │   ┌─────────▼──────────┐
        │   Auth Context │   │   │  Toast Context     │
        │ (JWT, User)    │   │   │ (Notifications)    │
        └────────────────┘   │   └────────────────────┘
                │             │
        ───────┴─────────│─────┴───────────
                        │
        ┌───────────────▼────────────────┐
        │        React Router v6          │
        │     (6 main routes)             │
        └───────────┬──────────┬──────────┘
                    │          │
        ┌───────────▼──┐  ┌────▼──────────┐
        │  Auth Routes │  │  Page Routes  │
        ├──────────────┤  ├───────────────┤
        │ /login       │  │ /             │
        │ /register    │  │ /event/:id    │
        └──────────────┘  │ /student-*    │
                          │ /organizer-*  │
                          │ /admin-*      │
                          └───────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
    ┌───▼───┐        ┌────────▼────────┐    ┌──────▼────┐
    │ Pages │        │  Components     │    │ Services  │
    ├───────┤        ├─────────────────┤    ├───────────┤
    │ 7     │        │ Navbar          │    │ API       │
    │ pages │        │ Sidebar         │    │ Axios     │
    │       │        │ EventCard       │    │ Endpoints │
    │       │        │ Forms           │    │           │
    │       │        │ Modals          │    │           │
    │       │        │ Loaders         │    │           │
    │       │        │ Toasts          │    │           │
    └───────┘        └─────────────────┘    └──────┬────┘
                                                   │
                                     ┌─────────────┼──────────────┐
                                     │             │              │
                            ┌────────▼─────┐  ┌──▼──────┐  ┌──▼────┐
                            │ Validators   │  │ Helpers │  │ Utils │
                            │ & Constants  │  │ & Date  │  │       │
                            └──────────────┘  └─────────┘  └───────┘
```

---

## 📡 API Flow

```
User Interface
      │
      ├─ Form Input ───┐
      │                │
      │            ┌───▼─────────────┐
      │            │ Form Validation │
      │            └───┬─────────────┘
      │                │
      │            ┌───▼──────────┐
      │            │ API Request  │ (axios)
      │            └───┬──────────┘
      │                │
      │    ┌───────────┼───────────┐
      │    │                       │
      │ ┌──▼──────────┐     ┌─────▼────────┐
      │ │ Success 200 │     │ Error 4xx/5xx│
      │ └──┬──────────┘     └─────┬────────┘
      │    │                      │
      │ ┌──▼──────────┐     ┌─────▼────────┐
      │ │ Update State│     │ 401: Logout  │
      │ └──┬──────────┘     └─────┬────────┘
      │    │                      │
      │ ┌──▼──────────────┐   ┌──▼──────────┐
      │ │ Show Toast      │   │ Show Error  │
      │ │ Success         │   │ Toast       │
      │ └──┬──────────────┘   └─────┬───────┘
      │    │                        │
      └────┴────────────────────────┴──────→ User Screen Update
```

---

## 🔐 Authentication Flow

```
User
  │
  ├─ Register/Login Form
  │
  ├─ Submit Credentials
  │         │
  │     ┌───▼──────────────┐
  │     │ Validate Input   │
  │     └───┬──────────────┘
  │         │
  │     ┌───▼──────────────────┐
  │     │ API: /auth/login or  │
  │     │ /auth/register       │
  │     └───┬──────────────────┘
  │         │
  │   ┌─────┴─────┐
  │   │           │
  │   Yes         No
  │   │           │
  ┌──▼──┐    ┌───▼─────┐
  │JWT  │    │ Error   │
  │Token│    │ Message │
  └──┬──┘    └─────────┘
     │
  ┌──▼───────────────────┐
  │ Store in localStorage│
  │ Set in axios headers │
  │ Save user to context │
  └──┬───────────────────┘
     │
  ┌──▼───────────────────┐
  │ Redirect to /        │
  │ Update UI            │
  └──────────────────────┘
```

---

## 🎯 Component Hierarchy

```
App
├── AuthProvider
│   └── ToastProvider
│       ├── Router
│       │   ├── Navbar
│       │   ├── Sidebar
│       │   ├── Main Content
│       │   │   ├── LoginPage
│       │   │   ├── RegisterPage
│       │   │   ├── HomePage
│       │   │   │   └── EventCard (multiple)
│       │   │   ├── EventDetailsPage
│       │   │   ├── StudentDashboardPage
│       │   │   │   └── EventCard (multiple)
│       │   │   ├── OrganizerDashboardPage
│       │   │   │   └── Modal (Create/Edit Event)
│       │   │   └── AdminDashboardPage
│       │   │       ├── Stats Cards
│       │   │       ├── Event Table
│       │   │       └── User Table
│       │   └── ToastContainer
```

---

## 📦 State Management Flow

```
User Interaction
      │
      ├─ Context Update (AuthContext/ToastContext)
      │
      ├─ Component State Update (useState)
      │
      ├─ Re-render Affected Components
      │
      ├─ Update DOM
      │
      └─ UI Update Display
```

---

## 🔄 Page Flow Diagram

```
START
  │
  ├─ /login ────────────┐
  │                     │
  ├─ /register ────────┤
  │                     │
  └─ Anonymous ────────┤
                        │
                    ┌───▼────────────────┐
                    │ Authenticate?      │
                    └───┬────────┬───────┘
                        │        │
                      Yes        No
                        │        │
                    ┌───▼┐   ┌──▼──────┐
                    │ /  │   │ /login  │
                    └───┬┘   └─────────┘
                        │
           ┌────────────┼────────────┐
           │            │            │
        ┌──▼─┐      ┌──▼──┐     ┌───▼────┐
        │Role│      │Role │     │Role    │
        │    │      │     │     │        │
        │    │      │     │     │        │
    Student Organizer Admin View Profile
        │      │       │
    ┌───┘      │       │
    │  ┌──────┘        │
    │  │  ┌───────────┘
    │  │  │
    └─┬┴──┴─ Dashboard
      │
      └─ Event Details
           │
           ├─ Register
           │
           └─ Unregister
```

---

## 🎨 UI Component Stack

```
┌───────────────────────────────────────┐
│         Application UI                 │
├───────────────────────────────────────┤
│                                       │
│  ┌─────────────────────────────────┐  │
│  │      Navbar (UserMenu)          │  │
│  └─────────────────────────────────┘  │
│  ┌─────────────────────────────────┐  │
│  │          Main Layout            │  │
│  │  ┌─────────────┬──────────────┐ │  │
│  │  │   Sidebar   │   Page       │ │  │
│  │  │             │ Content      │ │  │
│  │  │ - Home      │              │ │  │
│  │  │ - My Events │ ┌──────────┐ │ │  │
│  │  │ - Dashboard │ │ Cards    │ │ │  │
│  │  │             │ │ Forms    │ │ │  │
│  │  │             │ │ Modals   │ │ │  │
│  │  │             │ │ Tables   │ │ │  │
│  │  │             │ └──────────┘ │ │  │
│  │  └─────────────┴──────────────┘ │  │
│  └─────────────────────────────────┘  │
│  ┌─────────────────────────────────┐  │
│  │  Toast Notification Container   │  │
│  │     (Bottom Right)              │  │
│  └─────────────────────────────────┘  │
│                                       │
└───────────────────────────────────────┘
```

---

## 📱 Responsive Behavior

```
Screen Size: 320px - 767px (Mobile)
├─ Full-width layout
├─ Hamburger menu (Sidebar toggle)
├─ Stack navigation vertically
├─ Single column for cards
└─ Touch-friendly buttons

Screen Size: 768px - 1199px (Tablet)
├─ Two-column layout option
├─ Sidebar visible but collapsible
├─ Two columns for cards
└─ Optimized spacing

Screen Size: 1200px+ (Desktop)
├─ Full sidebar visible
├─ Multi-column layout
├─ Three+ columns for cards
└─ Full navigation visible
```

---

## 🔒 Security Architecture

```
Request
  │
  ├─ Add JWT Token (Interceptor)
  │
  ├─ Send to Backend
  │
  ├─ Receive Response
  │
  ├─ Check Status
  │   ├─ 200-299: Success
  │   ├─ 401: Logout & Redirect
  │   ├─ 4xx: Show Error Toast
  │   └─ 5xx: Show Error Toast
  │
  └─ Update UI/State
```

---

## ⚡ Performance Optimization

```
Frontend
├─ Code Splitting
│  └─ React Router lazy loading
│
├─ Debounced Operations
│  └─ Search input (500ms)
│
├─ Memoization
│  └─ Component optimization
│
├─ Lazy Loading
│  └─ Images on scroll
│
└─ Caching
   └─ localStorage for auth
```

---

## 🚀 Build & Deployment Pipeline

```
Source Code
    │
    ├─ npm install
    │
    ├─ npm start (Development)
    │ or
    ├─ npm run build (Production)
    │
    ├─ Webpack bundles code
    │
    ├─ Tailwind CSS compilation
    │
    ├─ Output: /build folder
    │
    └─ Deploy to:
       ├─ Vercel
       ├─ Netlify
       ├─ GitHub Pages
       └─ Your Server
```

---

## 📊 Data Flow Summary

```
User Action
    │
    ├─ Trigger Handler
    │
    ├─ Validate Input
    │
    ├─ Make API Call
    │
    ├─ Handle Response
    │
    ├─ Update State
    │
    ├─ Re-render Components
    │
    ├─ Show Notification
    │
    └─ Update DOM
```

---

**This architecture ensures scalability, maintainability, and optimal user experience.**
