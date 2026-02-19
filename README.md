# Sensei Travel App - Frontend

A modern SwiftUI-based travel companion app for iOS with AI-powered itinerary planning, expense tracking, and local recommendations.

## 🌐 Overview

This is the **frontend repository** for the Sensei Travel App. Built with React and Vite, following modern web development practices with a focus on user experience and performance.

## 🏗️ Architecture

```
┌─────────────────┐
│   React SPA     │──────▶ Backend API
│   (Vite)        │──────▶ AI Service
└─────────────────┘
```

### Tech Stack

- **React 18** with Hooks and Context API
- **Vite** for fast development and optimized builds
- **React Router** for navigation
- **Axios** for API communication
- **CSS3** with modern styling

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your backend URLs
```

### Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📋 Environment Variables

Create a `.env` file:

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_AI_SERVICE_URL=http://localhost:8000
```

### Production Configuration

```env
VITE_API_BASE_URL=https://your-backend.railway.app/api
VITE_AI_SERVICE_URL=https://your-ai-service.railway.app
```

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Layout.jsx
│   │   ├── PatientForm.jsx
│   │   └── ProtectedRoute.jsx
│   ├── pages/            # Page components
│   │   ├── Dashboard.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── PatientChat.jsx
│   ├── context/          # React Context providers
│   │   └── AuthContext.jsx
│   ├── services/         # API service layer
│   │   └── api.js
│   ├── App.jsx           # Root component
│   └── main.jsx          # Entry point
├── public/               # Static assets
├── index.html            # HTML template
├── vite.config.js        # Vite configuration
└── package.json
```

## 🎨 UI Design System

### Color Palette
- **Deep Green**: `#0A1412` - Primary background
- **Forest Green**: `#0B3930` - Secondary background
- **Mint**: `#4EC8A8` - Accent color

### Styling Conventions
- Dark theme by default
- Blur effects and rounded corners
- SF Symbols for icons (web equivalents)
- Apple-style minimal design

## 🌐 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

**Configuration:**
- Framework Preset: **Vite**
- Root Directory: `.` (or specify frontend folder if in monorepo)
- Build Command: `npm run build`
- Output Directory: `dist`

### Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod
```

### Docker

```bash
# Build image
docker build -t sensei-frontend .

# Run container
docker run -p 3000:80 sensei-frontend
```

## 📡 API Integration

The frontend communicates with two backend services:

### Backend API
- Authentication (login, register, profile)
- Patient management
- Chat history

### AI Service
- AI-powered chat responses
- Itinerary generation
- OCR processing

Example API call:

```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add auth token to requests
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
```

## 🔒 Security Features

- JWT token management
- Protected routes with authentication checks
- XSS prevention with React's built-in escaping
- CORS handling
- Secure token storage

## 🧪 Testing

```bash
# Run tests (if configured)
npm test

# Run tests with coverage
npm run test:coverage
```

## 📊 Performance Optimization

- Code splitting with React Router
- Lazy loading of components
- Optimized bundle with Vite
- Tree shaking for smaller bundle size
- CDN deployment for static assets

## 🐛 Common Issues

### Issue: API calls failing
**Solution:** Check that `VITE_API_BASE_URL` is correctly set and backend is running

### Issue: CORS errors
**Solution:** Ensure backend CORS configuration allows your frontend URL

### Issue: Build fails
**Solution:** Clear node_modules and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

## 🔗 Related Repositories

- **Backend:** [sensei-backend-repo](../sensei-backend-repo)
- **AI Service:** [sensei-ai-service-repo](../sensei-ai-service-repo)

