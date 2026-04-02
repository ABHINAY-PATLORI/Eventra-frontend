# Installation & Development Guide

## Quick Start

### 1. Install Dependencies

```bash
cd Frontend
npm install
```

This will install all required packages:
- React 18
- React Router v6
- Axios
- Tailwind CSS
- Heroicons

### 2. Setup Environment

Create a `.env.local` file (copy from `.env.example`):

```bash
cp .env.example .env.local
```

### 3. Configure API URL

Edit `.env.local` and set your backend API URL:

```
REACT_APP_API_URL=http://localhost:5000/api
```

> **Note**: Make sure your backend server is running on the specified port.

### 4. Start Development Server

```bash
npm start
```

The app will automatically open at `http://localhost:3000`

---

## Backend Setup (Optional)

If you don't have a backend running, here's what you need:

### Required API Endpoints

Your backend should implement these endpoints:

#### Authentication
```
POST   /api/auth/login                - Login
POST   /api/auth/register             - Register
POST   /api/auth/logout               - Logout
```

#### Events
```
GET    /api/events                    - Get all events
GET    /api/events/:id                - Get event by ID
POST   /api/events                    - Create event
PUT    /api/events/:id                - Update event
DELETE /api/events/:id                - Delete event
GET    /api/events/search             - Search events
```

#### Registrations
```
POST   /api/events/:id/register       - Register for event
POST   /api/events/:id/unregister     - Unregister from event
GET    /api/registrations/my-registrations - Get user registrations
GET    /api/events/:id/participants   - Get event participants
```

#### Users
```
GET    /api/users/profile             - Get current user profile
PUT    /api/users/profile             - Update user profile
GET    /api/users                     - Get all users (Admin only)
DELETE /api/users/:id                 - Delete user (Admin only)
```

#### Admin
```
GET    /api/admin/stats               - Get dashboard stats
GET    /api/admin/events/pending      - Get pending events
POST   /api/admin/events/:id/approve  - Approve event
POST   /api/admin/events/:id/reject   - Reject event
```

---

## Project Structure

```
Frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.js
│   │   │   ├── Card.js
│   │   │   ├── Input.js
│   │   │   ├── Modal.js
│   │   │   ├── Badge.js
│   │   │   ├── Loader.js
│   │   │   └── Toast.js
│   │   ├── Navbar.js
│   │   ├── Sidebar.js
│   │   ├── EventCard.js
│   │   ├── ProtectedRoute.js
│   │   └── index.js
│   ├── pages/
│   │   ├── LoginPage.js
│   │   ├── RegisterPage.js
│   │   ├── HomePage.js
│   │   ├── EventDetailsPage.js
│   │   ├── StudentDashboardPage.js
│   │   ├── OrganizerDashboardPage.js
│   │   └── AdminDashboardPage.js
│   ├── context/
│   │   ├── AuthContext.js
│   │   └── ToastContext.js
│   ├── services/
│   │   └── api.js
│   ├── utils/
│   │   ├── validators.js
│   │   ├── helpers.js
│   │   └── constants.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── tailwind.config.js
├── postcss.config.js
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

---

## Development Tips

### Enable Debug Mode

Add this to your `.env.local`:

```
REACT_APP_DEBUG=true
```

Then in your browser console:

```javascript
// Check auth state
localStorage.getItem('authToken')
localStorage.getItem('user')

// Check API calls
// Enable in DevTools Network tab
```

### Common Commands

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Analyze build
npm run build -- --analyze
```

### Tailwind CSS Tips

If styles aren't loading:

1. Make sure Tailwind watch is running
2. Restart the dev server
3. Clear browser cache (Ctrl+Shift+Delete)

---

## Troubleshooting

### Issue: "Cannot find module"

**Solution**: Run `npm install` again

### Issue: API calls returning 404

**Solution**: Check if backend is running and API URL is correct in `.env.local`

### Issue: Styles not loading

**Solution**: 
1. Restart the dev server
2. Rebuild Tailwind CSS
3. Clear browser cache

### Issue: "401 Unauthorized"

**Solution**: 
1. Login again
2. Check if token is corrupted
3. Clear localStorage: `localStorage.clear()`

### Issue: Blank page on load

**Solution**:
1. Check browser console for errors
2. Check if backend API is accessible
3. Try clearing cache and hard refresh (Ctrl+Shift+R)

---

## Testing Credentials

### Student Account
```
Email: student@example.com
Password: password123
```

### Organizer Account
```
Email: organizer@example.com
Password: password123
```

### Admin Account
```
Email: admin@example.com
Password: password123
```

---

## Performance Optimization

### Current Optimizations
- Code splitting with React Router
- Debounced search input
- Lazy loading of images
- Skeleton loading UI
- Memoized components

### Future Optimizations
- Add React.memo for expensive components
- Implement virtual scrolling for large lists
- Add service worker for offline support
- Optimize bundle size

---

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

---

## Additional Resources

### Documentation
- [React Docs](https://react.dev)
- [React Router Docs](https://reactrouter.com)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Axios Docs](https://axios-http.com)

### Useful Tools
- [Redux DevTools](https://chrome.google.com/webstore/detail/redux-devtools)
- [React DevTools](https://chrome.google.com/webstore/detail/react-developer-tools)
- [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss)

---

## Next Steps

1. **Setup Backend**: Implement or connect to your backend API
2. **Customize Branding**: Update logo and colors
3. **Add More Features**: Implement notifications, filters, etc.
4. **Add Testing**: Setup Jest and React Testing Library
5. **Deploy**: Deploy to Vercel, Netlify, or your server

---

## Support

For issues, questions, or suggestions:
1. Check the README.md
2. Check existing GitHub issues
3. Create a detailed issue report

**Happy coding! 🚀**
