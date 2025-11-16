# Project Setup Guide

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- MongoDB
- Python (for frontend server)

## Installation Steps

### 1. Clone the Repository

```bash
git clone <repository-url>
cd chef-booking-app
```

### 2. Backend Setup

Navigate to the backend directory:
```bash
cd backend
```

Install dependencies:
```bash
npm install
```

Start the server:
```bash
npm start
```

The backend server will run on `http://localhost:5000`

### 3. Frontend Setup

Navigate to the frontend directory:
```bash
cd frontend
```

Start a local server (using Python):
```bash
python -m http.server 8000
```

The frontend will be accessible at `http://localhost:8000`

### 4. Database Setup

Make sure MongoDB is running on your system. The application expects MongoDB to be available at `mongodb://localhost:27017`.

If you need to change the MongoDB connection string, update it in `backend/src/server.js`.

## Running the Application

To run both frontend and backend simultaneously, from the root directory:

```bash
npm start
```

This will start both servers using the concurrently package.

## Chef Registration

For chef registration, use one of the following verification codes:
- CHEF2025
- PROCHF25
- BANGCHF

These codes are defined in the backend and can be modified in `backend/src/server.js`.

## Troubleshooting

### Common Issues

1. **Port already in use**: If you see an error about ports being in use, you can change the ports in the respective configuration files.

2. **MongoDB connection error**: Ensure MongoDB is running and accessible. You may need to start the MongoDB service:
   - Windows: `net start MongoDB`
   - Mac/Linux: `sudo systemctl start mongod` or `mongod`

3. **Missing dependencies**: If you encounter any missing module errors, run `npm install` in the backend directory.

### Additional Notes

- The application is configured to run on specific ports. Modify as needed for your environment.
- All API endpoints are prefixed with `/api`.
- JWT tokens are used for authentication and have a 24-hour expiration time.