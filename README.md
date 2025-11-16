# ChefHome - Professional Chef Booking Platform

ChefHome is a full-stack web application that connects customers with professional chefs for in-home cooking services in Bangalore.

## Table of Contents
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Usage](#usage)
- [Marketing Website](#marketing-website)
- [API Endpoints](#api-endpoints)
- [Contributing](#contributing)
- [License](#license)

## Features

### Customer Features
- User registration and login
- Browse and search chefs by cuisine
- View chef profiles and reviews
- Book chefs for specific dates/times
- View booking confirmations
- Leave reviews and ratings for chefs

### Chef Features
- Registration and login (with verification)
- Dashboard with statistics
- Manage booking requests (accept/reject)
- View ratings and reviews
- Track booking history

## Technology Stack

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Authentication**: JWT
- **Other**: RESTful API

## Project Structure

```
chef-booking-app/
├── backend/
│   ├── src/
│   │   └── server.js          # Main server file
│   ├── package.json            # Backend dependencies
│   └── package-lock.json       # Dependency lock file
├── frontend/
│   ├── src/
│   │   ├── assets/             # Images and other assets
│   │   ├── index.html          # Main HTML file
│   │   ├── app.js              # Main JavaScript file
│   │   └── styles.css          # Main CSS file
├── docs/                       # Documentation files
├── public/                     # Public assets
│   ├── marketing/              # Marketing website files
│   │   ├── index.html          # Marketing homepage
│   │   ├── Resources/          # Marketing resources
│   │   └── Vendors/            # Vendor files
│   └── index.html              # Public landing page
└── README.md                   # This file
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or remote instance)

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm start
   ```
   The backend server will run on `http://localhost:5000`

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Start a local server (using Python):
   ```bash
   python -m http.server 8000
   ```
   The frontend will be accessible at `http://localhost:8000`

## Marketing Website

The project includes a marketing website located in the `public/marketing` directory. This website serves as a promotional landing page for the ChefHome service and includes:

- Modern responsive design
- Information about the service
- Chef testimonials and reviews
- Location-based content for Bangalore
- Mobile app download links

To view the marketing website:
1. Start a local server in the `public/marketing` directory:
   ```bash
   cd public/marketing
   python -m http.server 8001
   ```
2. Access it at `http://localhost:8001`

## Usage

1. Register as a customer or chef
2. For chef registration, use one of the following verification codes:
   - CHEF2025
   - PROCHF25
   - BANGCHF
3. Customers can browse chefs and book services
4. Chefs can manage their bookings through the dashboard

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Chefs
- `GET /api/chefs` - Get all chefs
- `GET /api/chefs/:id` - Get a specific chef
- `POST /api/chefs/:id/reviews` - Add a review to a chef

### Bookings
- `POST /api/bookings` - Create a new booking
- `GET /api/bookings/customer` - Get customer bookings
- `GET /api/bookings/chef` - Get chef bookings
- `PATCH /api/bookings/:id/status` - Update booking status

### Dashboard
- `GET /api/chef/stats` - Get chef dashboard statistics

## Contributing

1. Fork the repository
2. Create a new branch for your feature
3. Commit your changes
4. Push to the branch
5. Create a pull request

## License

This project is licensed under the MIT License.