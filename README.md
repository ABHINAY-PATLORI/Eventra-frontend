# College Event Management System - Frontend

A modern, professional React-based frontend for a College Event Management System with role-based access, real-time event management, and comprehensive user dashboards.

## 🚀 Features

### Authentication & Authorization
- **User Registration** with role selection (Student, Organizer)
- **Secure Login** with JWT token storage
- **Role-Based Routing** (Student, Organizer, Admin)
- **Protected Routes** with automatic redirection
- **Persistent Sessions** using localStorage

### Home Page
- **Browse All Events** in a responsive grid layout
- **Search Events** by title with debounced search
- **Filter Events** by location and date
- **Event Cards** displaying key information
- **Quick Registration** with one-click registration

### Event Details Page
- **Complete Event Information** with organizer details
- **Remaining Seats Display** with real-time updates
- **Register/Unregister** functionality
- **Event Stats** showing total participants
- **Responsive Design** optimized for all devices

### Student Dashboard
- **View Registered Events** in one place
- **Filter by Status** (Upcoming, Attended, All)
- **Dashboard Stats** with registration count
- **Quick Unregistration** with confirmation
- **Event Timeline** tracking

### Organizer Dashboard
- **Create New Events** with comprehensive form
- **Edit Existing Events** inline
- **Delete Events** with confirmation
- **Dashboard Stats** showing events and registrations
- **Event Management** interface with multiple views
- **Participant Tracking** for each event

### Admin Dashboard
- **System Statistics** (Users, Events, Registrations)
- **Pending Event Approvals** with accept/reject
- **User Management** with search and delete
- **Role Filtering** and active user tracking
- **Comprehensive Analytics** dashboard

### Components & UI
- **Reusable Components** (Button, Card, Input, Modal, Badge)
- **Toast Notifications** for success/error feedback
- **Skeleton Loading** UI for better UX
- **Responsive Navbar** with user profile dropdown
- **Role-Based Sidebar** with navigation
- **Modern Design** using Tailwind CSS
- **Smooth Animations** and hover effects
- **Loading States** throughout the app

### API Integration
- **Axios Interceptors** for automatic token injection
- **Error Handling** with user-friendly messages
- **Request/Response** logging
- **Base URL Configuration** via environment variables
- **Automatic 401 Handling** with redirect to login

### Form Validation
- **Email Validation** with regex patterns
- **Password Strength** requirements
- **Real-Time Error** messaging
- **Field-Level Validation** with clear feedback
- **Date/Time Validation** for event creation
- **Custom Validators** for all forms

### State Management
- **React Context API** for authentication
- **Toast Context** for notifications
- **Persistent Auth State** across sessions
- **Role-Based UI** rendering

## 📁 Project Structure

```
src/
├── components/
│   ├── common/
│   │   ├── Button.js
│   │   ├── Card.js
│   │   ├── Input.js
│   │   ├── Modal.js
│   │   ├── Badge.js
│   │   ├── Loader.js
│   │   └── Toast.js
│   ├── Navbar.js
│   ├── Sidebar.js
│   ├── EventCard.js
│   └── ProtectedRoute.js
├── pages/
│   ├── LoginPage.js
│   ├── RegisterPage.js
│   ├── HomePage.js
│   ├── EventDetailsPage.js
│   ├── StudentDashboardPage.js
│   ├── OrganizerDashboardPage.js
│   └── AdminDashboardPage.js
├── context/
│   ├── AuthContext.js
│   └── ToastContext.js
├── services/
│   └── api.js
├── utils/
│   ├── validators.js
│   └── helpers.js
├── App.js
├── index.js
└── index.css
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Git

### Steps

1. **Clone the repository**
   ```bash
   cd c:\mini-project\Frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   cp .env.example .env.local
   ```

4. **Configure API URL** (optional)
   Edit `.env.local` and update `REACT_APP_API_URL` if your backend is running on a different port:
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   ```

5. **Start development server**
   ```bash
   npm start
   ```

   The app will open automatically at `http://localhost:3000`

## 🔑 Authentication

### Demo Credentials

For testing purposes, use these credentials:

- **Student Account**
  - Email: `student@example.com`
  - Password: `password123`

- **Organizer Account**
  - Email: `organizer@example.com`
  - Password: `password123`

- **Admin Account**
  - Email: `admin@example.com`
  - Password: `password123`

### How Authentication Works

1. User registers with email, password, and role
2. Backend generates JWT token
3. Token stored in localStorage
4. Token attached to all API requests via interceptor
5. Automatic logout on 401 response
6. User data persisted across sessions

## 🎨 Styling & Design

### Tailwind CSS
- Custom color scheme (primary, secondary, accent)
- Responsive breakpoints (mobile, tablet, desktop)
- Utility-first approach for rapid development
- Custom animations (fadeIn, slideUp)
- Consistent spacing and typography

### Color Palette
- **Primary**: #3B82F6 (Blue)
- **Secondary**: #8B5CF6 (Purple)
- **Accent**: #EC4899 (Pink)
- **Dark**: #1F2937 (Gray-900)

## 📡 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout

### Events
- `GET /api/events` - Get all events
- `GET /api/events/:id` - Get event details
- `POST /api/events` - Create event (Organizer)
- `PUT /api/events/:id` - Update event (Organizer)
- `DELETE /api/events/:id` - Delete event (Organizer)
- `GET /api/events/search` - Search events

### Registrations
- `POST /api/events/:id/register` - Register for event
- `POST /api/events/:id/unregister` - Unregister from event
- `GET /api/registrations/my-registrations` - Get user registrations
- `GET /api/events/:id/participants` - Get event participants

### Users
- `GET /api/users/profile` - Get current user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users` - Get all users (Admin)
- `DELETE /api/users/:id` - Delete user (Admin)

### Admin
- `GET /api/admin/stats` - Get dashboard statistics
- `GET /api/admin/events/pending` - Get pending events
- `POST /api/admin/events/:id/approve` - Approve event
- `POST /api/admin/events/:id/reject` - Reject event

## 🧩 Component Documentation

### Button Component
```jsx
<Button 
  variant="primary" // primary, secondary, danger, success, ghost, outline
  size="md" // sm, md, lg
  onClick={handleClick}
  disabled={false}
  fullWidth={false}
>
  Click me
</Button>
```

### Input Component
```jsx
<Input
  label="Email"
  name="email"
  type="email"
  placeholder="you@example.com"
  value={value}
  onChange={handleChange}
  error={errorMessage}
  required
/>
```

### Modal Component
```jsx
<Modal
  isOpen={isOpen}
  onClose={handleClose}
  title="Modal Title"
  size="md" // sm, md, lg, xl, 2xl
  footer={<Button>Save</Button>}
>
  Modal content here
</Modal>
```

### EventCard Component
```jsx
<EventCard
  event={eventData}
  isRegistered={false}
  isOrganizer={false}
  onRegister={handleRegister}
  onUnregister={handleUnregister}
  onEdit={handleEdit}
  onDelete={handleDelete}
  showActions={true}
/>
```

## 🔒 Security Features

- **JWT Authentication** with secure token storage
- **Password Validation** with strength requirements
- **Input Sanitization** for all forms
- **Protected Routes** with role-based access
- **Automatic Session** expiration on 401
- **CORS Headers** support
- **Secure API** communication

## 📱 Responsive Design

The app is fully responsive and works seamlessly on:
- **Desktop** (1200px+)
- **Tablet** (768px - 1199px)
- **Mobile** (320px - 767px)

Breakpoints:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

## 🚀 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## 📋 Available Scripts

### Development
```bash
npm start
```
Runs the app in development mode.

### Build
```bash
npm run build
```
Builds the app for production.

### Test
```bash
npm test
```
Runs the test suite.

### Eject
```bash
npm run eject
```
Ejects configuration (irreversible).

## 🐛 Debugging Tips

1. **Check Console**: Open browser DevTools (F12) for errors
2. **API Issues**: Verify backend is running on correct port
3. **Auth Issues**: Check localStorage for token
4. **Styling Issues**: Run `npm start` to rebuild Tailwind CSS
5. **Component Issues**: Check React DevTools extension

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [React Router Documentation](https://reactrouter.com)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Axios Documentation](https://axios-http.com)
- [Heroicons](https://heroicons.com)

## 🤝 Contributing

To contribute to this project:

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Built with ❤️ for college event management.

## 🙋 Support

For issues and questions:
1. Check existing GitHub issues
2. Create a new issue with detailed description
3. Include screenshots if applicable

---

**Happy coding! 🎉**
