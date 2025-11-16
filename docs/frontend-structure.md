# Frontend Structure Documentation

## File Structure

```
frontend/
├── src/
│   ├── assets/
│   │   ├── images/
│   │   └── gifs/
│   ├── index.html
│   ├── app.js
│   └── styles.css
```

## Main Files

### index.html
The main HTML file that contains all the pages and UI elements for the application:
- Landing page
- Authentication page (login/register)
- Customer browse page
- Booking page
- Confirmation page
- Chef dashboard
- Customer bookings page

### app.js
The main JavaScript file that handles all frontend logic:
- User authentication
- Page navigation
- API calls to backend
- DOM manipulation
- Event handling

### styles.css
The main CSS file that contains all styling for the application:
- Responsive design
- Color scheme
- Component styling
- Layout definitions

## Pages

### 1. Landing Page
The initial page that users see when they visit the application. It allows users to select their role (customer or chef).

### 2. Authentication Page
Handles both login and registration for customers and chefs. For chef registration, a verification code is required.

### 3. Customer Browse Page
Allows customers to:
- Search for chefs by cuisine
- View chef profiles
- See ratings and reviews
- Book a chef

### 4. Booking Page
Allows customers to:
- Select date and time
- Specify cuisine type
- Enter number of guests
- Provide location details
- Confirm booking

### 5. Confirmation Page
Shows booking details after successful booking creation.

### 6. Chef Dashboard
Chef's main interface that displays:
- Statistics (total bookings, monthly bookings, rating)
- Upcoming bookings with filtering options
- Ability to accept/reject booking requests

### 7. Customer Bookings Page
Shows all bookings for a customer with:
- Status indicators
- Ability to cancel pending bookings
- Option to leave reviews for completed bookings

## Components

### Chef Cards
Display chef information including:
- Name and specialty
- Rating and experience
- Price information
- Book Now button

### Booking Forms
Interactive forms for collecting booking information:
- Date picker with validation
- Time selection
- Cuisine type selection
- Guest count with validation (max 10)
- Location input

### Review System
Allows customers to:
- Rate chefs on a 1-5 scale
- Leave comments
- View existing reviews

### Navigation
Consistent navigation elements across pages:
- Logo and brand name
- Logout functionality
- Page-specific navigation links

## Styling

### Color Scheme
- Primary: Orange (#ea580c)
- Secondary: Various shades of gray
- Status colors:
  - Pending: Yellow
  - Accepted: Green
  - Rejected: Red
  - Completed: Blue

### Responsive Design
The application is designed to work on various screen sizes:
- Mobile-friendly layout
- Flexible grids
- Appropriate spacing and sizing

### Typography
- Primary font: Lato
- Clear hierarchy of headings
- Readable body text

## JavaScript Functionality

### Authentication
- Token-based authentication
- Local storage for session management
- Role-based access control

### API Integration
- RESTful API calls using fetch
- Error handling and user feedback
- Loading states

### DOM Manipulation
- Dynamic content rendering
- Event listeners for user interactions
- Form validation

### State Management
- Page visibility control
- Booking data management
- User session handling