# Employee Management System - ReactJS Assignment

A full-featured React application for managing employee data with authentication, photo capture, and advanced analytics.

## 🎯 Features

### ✅ Authentication
- **Login Page**: User authentication with demo credentials
  - Username: `testuser`
  - Password: `Test123`
- Secure session management with localStorage
- Auto-redirect to login if session expires

### 📋 Employee Directory (List Page)
- Display employee data from REST API
- Interactive table with sorting capabilities
- Click on any employee row to view detailed information
- Real-time data fetching from backend API
- Responsive design for mobile and desktop

### 👤 Employee Details Page
- Comprehensive employee profile display
- Shows: ID, Name, Email, Phone, Salary, City, Department
- **Photo Capture Button**: Opens camera to take employee photo
- Navigation controls to switch between pages

### 📷 Photo Capture System
- Real-time webcam access using React Webcam
- Capture high-quality JPEG images
- Camera permission handling
- Retake photo option

### 🖼️ Photo Result Page
- Display captured photos
- Download captured images
- Easy navigation back to list or to retake photo
- Image metadata display

### 📊 Analytics & Visualization (Graph Page)
Three different chart types to visualize salary data:
- **Bar Chart**: Classic salary comparison
- **Line Chart**: Salary trends visualization
- **Pie Chart**: Salary distribution percentage

Features:
- First 10 employees data visualization
- Summary statistics (Total, Average, Highest, Lowest salary)
- Interactive chart controls
- Responsive layouts

### 🎨 User Interface
- Modern gradient design with purple/blue theme
- Responsive navigation bar with user info
- Smooth animations and transitions
- Mobile-friendly layout
- Loading states and error handling
- Clean and intuitive design

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.2.0
- **Routing**: React Router v7.13.1
- **HTTP Client**: Axios 1.13.5
- **Charts**: Recharts 3.7.0
- **Camera**: React Webcam 7.2.0
- **Build Tool**: Vite 7.3.1
- **Styling**: CSS3 with modern features
- **Development**: ESLint for code quality

## 📦 Installation

1. **Clone/Extract the project**
```bash
cd react-assignment
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Build for production**
```bash
npm run build
```

5. **Preview production build**
```bash
npm run preview
```

## 🚀 Getting Started

### Login
1. Start the application
2. Enter credentials:
   - Username: `testuser`
   - Password: `Test123`
3. Click "Login"

### Explore Employee List
1. After login, browse the employee directory
2. Click any employee row to view details
3. Use "View Salary Graph" button to see analytics

### Capture Photos
1. From employee details page, click "Capture Employee Photo"
2. Allow camera permissions
3. Position subject and click "Capture Photo"
4. Download or retake photos as needed

### View Analytics
1. From list page, click "📊 View Salary Graph"
2. Toggle between Bar, Line, and Pie charts
3. View summary statistics at the bottom

## 📱 REST API Integration

**API Endpoint**: `https://backend.jotish.in/backend_dev/gettabledata.php`

**Request Format**:
```json
{
  "username": "test",
  "password": "123456"
}
```

**Response Format**:
```json
{
  "body": [
    {
      "id": 1,
      "name": "Employee Name",
      "email": "email@example.com",
      "phone": "1234567890",
      "salary": 50000,
      "city": "New York",
      "department": "IT"
    }
  ]
}
```

## 📁 Project Structure

```
react-assignment/
├── src/
│   ├── pages/
│   │   ├── Login.jsx           # Authentication page
│   │   ├── List.jsx            # Employee directory
│   │   ├── Details.jsx         # Employee details
│   │   ├── Photo.jsx           # Camera capture
│   │   ├── PhotoResult.jsx     # Photo display
│   │   └── Graph.jsx           # Analytics dashboard
│   ├── components/
│   │   ├── Navbar.jsx          # Top navigation
│   │   └── Loader.jsx          # Loading spinner
│   ├── services/
│   │   └── api.js              # API service
│   ├── styles/
│   │   ├── Login.css
│   │   ├── List.css
│   │   ├── Details.css
│   │   ├── Photo.css
│   │   ├── PhotoResult.css
│   │   ├── Graph.css
│   │   ├── Navbar.css
│   │   └── Loader.css
│   ├── App.jsx                 # Main component with routing
│   ├── main.jsx                # Application entry point
│   ├── App.css                 # Global application styles
│   └── index.css               # Global styles
├── public/                      # Static assets
├── package.json                # Dependencies
├── vite.config.js             # Vite configuration
├── eslint.config.js           # ESLint rules
└── index.html                 # HTML template
```

## 🔧 Configuration

### Vite Config
- React plugin enabled
- Development server on port 5173
- Optimized production build

### ESLint
- React and React Hooks rules enabled
- React Refresh compatibility

## 🎨 Design Features

- **Color Scheme**: Purple/Blue gradient (Primary: #667eea, Secondary: #764ba2)
- **Typography**: Segoe UI, with responsive font sizes
- **Animations**: Smooth transitions and hover effects
- **Responsive**: Mobile-first approach with breakpoints at 768px
- **Accessibility**: Semantic HTML, proper contrast ratios

## 🔐 Security Features

- Session-based authentication with localStorage
- Credentials validated against demo credentials
- Proper error handling and validation
- Environment-safe API integration

## 📊 Performance Optimizations

- Lazy loading with React Suspense ready
- Optimized re-renders with React hooks
- Efficient state management
- Responsive chart rendering with Recharts
- Production build optimization with Vite

## 🌐 Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🐛 Common Issues & Solutions

### Camera Not Working
- Ensure browser has camera permissions
- Check if camera is in use by another application
- Try a different browser

### API Connection Failed
- Verify internet connection
- Check if backend API is online
- Review CORS settings

### Chart Not Displaying
- Ensure you have at least 10 employees in data
- Check browser console for errors
- Try refreshing the page

## 🚀 Deployment

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

## 📝 Notes

- Credentials are hardcoded for demo purposes
- API calls use demo backend server
- Camera access requires HTTPS in production (except localhost)
- Current demo data shows limited employee records

## 👨‍💻 Developer Notes

- All styles use CSS3 with no external CSS frameworks
- Component-based architecture for maintainability
- Service-based API management
- Proper error boundaries and loading states
- Console-friendly development experience

## 📞 Support

For issues or questions, check:
1. Browser console for error messages
2. API endpoint availability
3. Camera permissions
4. Network connectivity

---

**Version**: 1.0.0
**Last Updated**: February 2026
**Status**: Fully Functional ✅

**Created with React by [Your Name]**
