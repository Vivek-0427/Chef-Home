# Backend Structure Documentation

## File Structure

```
backend/
├── src/
│   └── server.js
├── package.json
└── package-lock.json
```

## Main Files

### server.js
The main server file that contains all backend logic:
- Express.js server setup
- MongoDB connection
- Middleware configuration
- API routes
- Database models
- Authentication logic

### package.json
Contains project metadata and dependencies:
- Project name, version, description
- Dependencies (express, mongoose, bcryptjs, jsonwebtoken, cors)
- Scripts for running the server

## Database Models

### User Model
Represents both customers and chefs in the system:
- name: String (required)
- email: String (required, unique)
- phone: String
- password: String (required, hashed)
- userType: String (enum: 'customer' or 'chef')
- address: String (for customers)
- createdAt: Date (default: current date)

### Chef Model
Extends the User model with chef-specific information:
- userId: ObjectId (reference to User)
- name: String (required)
- specialty: String (required)
- rating: Number (default: 0)
- experience: String
- price: Object (base and perGuest pricing)
- location: String
- description: String
- reviews: Array of review objects
- createdAt: Date (default: current date)

### Booking Model
Represents booking requests between customers and chefs:
- customerId: ObjectId (reference to User)
- chefId: ObjectId (reference to Chef)
- date: Date (required)
- time: String (required)
- cuisine: String
- guests: Number
- customerLocation: String
- status: String (enum: 'pending', 'accepted', 'rejected', 'completed', default: 'pending')
- createdAt: Date (default: current date)

### Review Model
Embedded within the Chef model to store customer reviews:
- name: String (customer name)
- rating: Number (1-5)
- comment: String
- date: Date (default: current date)

## API Routes

### Authentication Routes
- `POST /api/auth/register` - Register new users
- `POST /api/auth/login` - Authenticate users

### Chef Routes
- `GET /api/chefs` - Retrieve all chefs (with optional search)
- `GET /api/chefs/:id` - Retrieve a specific chef
- `POST /api/chefs/:id/reviews` - Add a review to a chef

### Booking Routes
- `POST /api/bookings` - Create a new booking
- `GET /api/bookings/customer` - Get bookings for a customer
- `GET /api/bookings/chef` - Get bookings for a chef
- `PATCH /api/bookings/:id/status` - Update booking status

### Dashboard Routes
- `GET /api/chef/stats` - Get statistics for chef dashboard

## Middleware

### CORS Configuration
- Allows cross-origin requests from any origin
- Enables credentials

### JSON Parser
- Parses incoming JSON requests

### JWT Verification
- Verifies authentication tokens
- Protects routes that require authentication

## Security Features

### Password Encryption
- Uses bcryptjs to hash passwords
- Salt rounds: 10

### JWT Authentication
- Generates secure tokens for authenticated sessions
- Tokens expire after 24 hours
- Tokens contain user ID and user type

### Input Validation
- Validates required fields
- Checks data types
- Prevents injection attacks

### Chef Verification
- Requires verification codes for chef registration
- Predefined codes: CHEF2025, PROCHF25, BANGCHF

## Database Connection

### MongoDB
- Connection string: mongodb://localhost:27017/chefbooking
- Uses Mongoose ODM
- Connection error handling
- Success logging

## Error Handling

### General Error Responses
- 400: Bad Request (invalid input)
- 401: Unauthorized (missing or invalid token)
- 403: Forbidden (insufficient permissions)
- 404: Not Found (resource not found)
- 500: Internal Server Error (server issues)

### Route-Specific Errors
- User already exists
- Invalid credentials
- Chef not found
- Booking not found
- Invalid chef verification code

## Environment Configuration

### Port
- Default: 5000
- Configurable via environment variable

### JWT Secret
- Default: 'your-secret-key-change-in-production'
- Should be changed in production

### MongoDB Connection
- Default: 'mongodb://localhost:27017/chefbooking'
- Configurable via environment variable

## Business Logic

### Booking Validation
- Prevents booking past dates
- Limits guests to maximum of 10
- Ensures all required fields are provided

### Chef Pricing
- Base price per session
- Additional price per guest
- Dynamic price calculation

### Review System
- Updates chef's average rating
- Stores customer name with review
- Maintains review history

### Chef Statistics
- Calculates total bookings
- Tracks monthly bookings
- Computes average rating