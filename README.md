# HashMicro CRUD System - Frontend Developer Test

A modern, responsive CRUD (Create, Read, Update, Delete) system built with Vue.js and Pinia, featuring HashMicro's corporate branding and MaterialUI-inspired design.

## 🎨 Design Features

- **HashMicro Corporate Colors**: Red (#C4161C), Navy (#0F1A2C), and Orange (#F57C00)
- **MaterialUI Aesthetic**: Clean cards, elevated buttons, and smooth shadows
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Smooth Animations**: Fade-in, slide-in, and hover effects for enhanced UX
- **Modern Typography**: Roboto font family for professional appearance

## 🚀 Technologies Used

- **Vue.js 3** (CDN) - Progressive JavaScript framework
- **Pinia** (CDN) - State management for Vue.js
- **Pure CSS3** - Custom styling with CSS Grid and Flexbox
- **HTML5** - Semantic markup
- **JavaScript ES6+** - Modern JavaScript features

## 📁 Project Structure

```
├── index.html          # Main dashboard page
├── create.html         # Add new employee page
├── edit.html          # Edit employee page
├── css/
│   └── style.css      # Main stylesheet with HashMicro branding
├── js/
│   ├── app.js         # Main Vue.js application
│   ├── store.js       # Pinia store for state management
│   └── data.js        # Sample data and utility functions
└── README.md          # Project documentation
```

## 🎯 Features

### Dashboard (index.html)
- **Employee Overview**: Statistics cards showing total, active employees, departments, and average salary
- **Search & Filter**: Real-time search by name, email, or department with status filtering
- **Employee Table**: Sortable table with employee information and action buttons
- **Responsive Design**: Adapts to different screen sizes

### Create Employee (create.html)
- **Multi-section Form**: Personal, employment, and additional information sections
- **Form Validation**: Client-side validation with required field indicators
- **Live Preview**: Employee preview card updates as you type
- **Smooth Animations**: Form sections animate in with staggered timing

### Edit Employee (edit.html)
- **Pre-populated Form**: Loads existing employee data
- **Update & Delete**: Modify employee information or remove employee
- **Activity Log**: Shows recent employee activity (mock data)
- **Confirmation Dialogs**: Prevents accidental deletions

## 🎨 UI/UX Enhancements

### Animations & Transitions
- **Fade-in-up**: Cards and sections animate from bottom
- **Slide-in-right**: Tables and secondary content slide from right
- **Hover Effects**: Buttons and cards lift on hover
- **Loading States**: Spinner animations during form submissions

### Visual Elements
- **Gradient Backgrounds**: Subtle gradients on buttons and headers
- **Avatar Circles**: Colorful initials for employee identification
- **Status Badges**: Color-coded status indicators
- **Icon Integration**: Emoji icons for visual hierarchy

### Responsive Features
- **Mobile Navigation**: Collapsible navbar for mobile devices
- **Flexible Grids**: CSS Grid adapts to screen size
- **Touch-friendly**: Larger buttons and touch targets on mobile

## 🔧 State Management with Pinia

The application uses Pinia for centralized state management:

- **Employee Store**: Manages employee data, search filters, and CRUD operations
- **Reactive Getters**: Computed properties for filtered data and statistics
- **Actions**: Methods for data manipulation and API simulation

## 📱 Browser Compatibility

- **Modern Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **Mobile Browsers**: iOS Safari, Chrome Mobile, Samsung Internet
- **Progressive Enhancement**: Graceful degradation for older browsers

## 🚀 Getting Started

1. **Download**: Extract the ZIP file to your desired location
2. **Open**: Open `index.html` in your web browser
3. **Navigate**: Use the navigation bar to explore different pages
4. **Test**: Try creating, editing, and deleting employees

## 📋 Sample Data

The system includes 10 sample employees across different departments:
- Engineering (4 employees)
- Marketing (2 employees)
- Sales, HR, Finance, Operations, Customer Support (1 each)

## 🎯 Non-functional CRUD Operations

As requested, all CRUD operations are simulated:
- **Create**: Form submission shows success message and redirects
- **Read**: Data is displayed from JavaScript arrays
- **Update**: Edit form simulates API calls with loading states
- **Delete**: Confirmation dialog with simulated deletion

## 🎨 HashMicro Branding

The design incorporates HashMicro's visual identity:
- **Primary Red**: Used for primary actions and highlights
- **Navy Blue**: Professional text and headers
- **Orange**: Secondary actions and accents
- **Clean Layout**: Professional, enterprise-focused design

## 📞 Contact

This project was created as part of the HashMicro Frontend Developer technical test.

---

**Note**: This is a frontend-only implementation using CDN libraries for easy testing without setup requirements. All data is stored in JavaScript and will reset on page refresh.