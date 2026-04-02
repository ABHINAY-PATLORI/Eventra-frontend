# College Event Management System - Quick Reference Guide

## 🚀 Quick Start (2 minutes)

```bash
# 1. Navigate to project
cd Frontend

# 2. Install dependencies
npm install

# 3. Start development server
npm start

# 4. Open browser
# http://localhost:3000
```

---

## 📝 Demo User Credentials

| Role | Email | Password |
|------|-------|----------|
| Student | `student@example.com` | `password123` |
| Organizer | `organizer@example.com` | `password123` |
| Admin | `admin@example.com` | `password123` |

---

## 🗂️ Folder Guide

| Folder | Purpose |
|--------|---------|
| `src/components/` | Reusable UI components |
| `src/pages/` | Page components (full screen) |
| `src/services/` | API integration (Axios) |
| `src/context/` | React Context (Auth, Toast) |
| `src/utils/` | Helper functions, validators |
| `public/` | Static files |

---

## 💻 Key Routes

| Path | Description | Role |
|------|-------------|------|
| `/` | Home - Browse events | Public |
| `/login` | Login page | Public |
| `/register` | Registration page | Public |
| `/event/:id` | Event details | Public/Auth |
| `/student-dashboard` | My events | Student |
| `/organizer-dashboard` | Manage events | Organizer |
| `/admin-dashboard` | Admin panel | Admin |

---

## 🔑 Key Features Per Role

### 👨‍🎓 Student
- Browse all events
- Search & filter events
- Register/unregister
- View registered events
- Track attendance

### 📋 Organizer
- Create events
- Edit/delete events
- View participants
- Manage registrations
- Track stats

### 🔐 Admin
- View all users
- Approve/reject events
- Delete users
- View system stats
- Analytics dashboard

---

## 📦 Important Files

| File | Purpose |
|------|---------|
| `App.js` | Main app component with routing |
| `context/AuthContext.js` | Authentication state management |
| `services/api.js` | All API calls |
| `tailwind.config.js` | Tailwind CSS configuration |
| `index.css` | Global styles |

---

## 🛠️ Development Commands

```bash
# Development server
npm start

# Production build
npm run build

# Run tests
npm test

# Interactive eject (use with caution)
npm run eject
```

---

## 📡 API Integration

### Making API Calls

```javascript
import { eventsAPI } from '../services/api';

// Get all events
const response = await eventsAPI.getAll();

// Get single event
const event = await eventsAPI.getById(1);

// Create event
await eventsAPI.create(eventData);

// Update event
await eventsAPI.update(1, eventData);

// Delete event
await eventsAPI.delete(1);
```

---

## 🎨 Styling Components

### Using Components

```jsx
import { Button, Card, Input, Modal } from '../components';

// Button
<Button variant="primary" size="lg">Click me</Button>

// Card
<Card className="shadow-lg">Content</Card>

// Input
<Input label="Name" value={value} onChange={handleChange} error={error} />

// Modal
<Modal isOpen={true} onClose={handleClose} title="Title">
  Content
</Modal>
```

---

## 🔍 Debugging

### Check Auth State
```javascript
console.log(localStorage.getItem('authToken'));
console.log(JSON.parse(localStorage.getItem('user')));
```

### Monitor API Calls
- Open DevTools (F12)
- Go to Network tab
- Make API calls and inspect responses

### React DevTools
- Install React DevTools extension
- Inspect components
- Check context values

---

## 🚨 Common Issues & Fixes

| Issue | Solution |
|-------|----------|
| Styles not loading | Restart dev server |
| API 404 error | Check backend is running |
| Login not working | Check credentials and API URL |
| Components not updating | Check state updates |
| Build errors | Run `npm install` again |

---

## 📚 Component API Reference

### Button
```jsx
<Button 
  variant="primary|secondary|danger|success|ghost|outline"
  size="sm|md|lg"
  disabled={false}
  fullWidth={false}
  onClick={handler}
/>
```

### Input
```jsx
<Input
  type="text|email|password|number|date"
  label="Label"
  error="Error message"
  required={true}
  onChange={handler}
/>
```

### Modal
```jsx
<Modal
  isOpen={true}
  onClose={handler}
  title="Title"
  size="sm|md|lg|xl|2xl"
  footer={<Button>Save</Button>}
/>
```

### EventCard
```jsx
<EventCard
  event={eventObject}
  isRegistered={false}
  isOrganizer={false}
  onRegister={handler}
  onUnregister={handler}
  showActions={true}
/>
```

---

## 🎯 File Sizes

| Category | Size |
|----------|------|
| Bundle Size | ~150KB (gzipped) |
| CSS | ~30KB |
| Core JS | ~100KB |

---

## ✅ Pre-Deployment Checklist

- [ ] All routes working
- [ ] API endpoints connected
- [ ] Forms validated
- [ ] Responsive design tested
- [ ] Authentication flow working
- [ ] Error handling implemented
- [ ] Loading states added
- [ ] Toast notifications working
- [ ] Build completes without errors
- [ ] No console warnings/errors

---

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to:
- **Vercel**: `vercel deploy`
- **Netlify**: Drag & drop build folder
- **GitHub Pages**: Follow deployment guide
- **Your Server**: Push build folder to server

---

## 📞 Support

**For issues:**
1. Check this guide
2. Check browser console (F12)
3. Check React DevTools
4. Create GitHub issue with:
   - Error message
   - Steps to reproduce
   - Browser/OS info

---

**Last Updated**: 2024
**Version**: 1.0.0
