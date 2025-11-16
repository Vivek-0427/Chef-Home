# Directory Structure

This document provides an overview of the project's directory structure and the purpose of each file and folder.

## Root Directory

```
chef-booking-app/
├── backend/                    # Backend application files
├── frontend/                   # Frontend application files
├── docs/                       # Documentation files
├── public/                     # Public assets and landing page
│   └── marketing/              # Marketing website files
├── .gitignore                  # Git ignore file
├── CHANGELOG.md                # Project changelog
├── CODE_OF_CONDUCT.md          # Contributor code of conduct
├── CONTRIBUTING.md             # Contribution guidelines
├── LICENSE                     # MIT License
├── package.json                # Root package.json for project scripts
└── README.md                   # Main project documentation
```

## Backend Directory

```
backend/
├── src/
│   └── server.js              # Main server file with all backend logic
├── package.json               # Backend dependencies and scripts
└── package-lock.json          # Dependency lock file
```

### Backend/src/server.js
Contains all backend functionality:
- Express.js server setup
- MongoDB connection and models
- Middleware configuration
- API routes for authentication, chefs, bookings, and dashboard
- Security features and error handling

## Frontend Directory

```
frontend/
├── src/
│   ├── assets/                # Images, icons, and other media files
│   ├── index.html             # Main HTML file with all pages
│   ├── app.js                 # Main JavaScript file with frontend logic
│   └── styles.css             # Main CSS file with all styling
```

### Frontend/src/assets/
Contains all media files used in the application:
- PNG images (chef-hat.png, chef.png)
- JPG images (chef-in-restaurant-kitchen-cooking.jpg)
- GIF animations (clock.gif, home.gif, house.gif, verified.gif)

### Frontend/src/index.html
Single HTML file containing all application pages:
- Landing page
- Authentication page
- Customer browse page
- Booking page
- Confirmation page
- Chef dashboard
- Customer bookings page

### Frontend/src/app.js
Main JavaScript file handling:
- User authentication and session management
- Page navigation and DOM manipulation
- API calls to backend services
- Event handling and form validation
- Booking management and review system

### Frontend/src/styles.css
Main CSS file with all styling:
- Global styles and resets
- Component-specific styling
- Responsive design for different screen sizes
- Color scheme and typography

## Public Directory

```
public/
├── index.html                 # Simple landing page for the repository
└── marketing/                 # Marketing website files
    ├── index.html             # Marketing homepage
    ├── Resources/             # Marketing resources
    │   ├── CSS/               # Marketing CSS files
    │   ├── IMG/               # Marketing images
    │   └── JS/                # Marketing JavaScript files
    └── Vendors/               # Vendor files
        ├── CSS/               # Vendor CSS files
        ├── FONTS/             # Vendor fonts
        └── JS/                # Vendor JavaScript files
```

## Docs Directory

```
docs/
├── api-documentation.md       # Detailed API endpoint documentation
├── backend-structure.md       # Backend architecture and components
├── deployment.md              # Deployment guide and best practices
├── directory-structure.md     # This file
├── frontend-structure.md      # Frontend architecture and components
└── project-setup.md           # Installation and setup instructions
```

Each documentation file provides detailed information about specific aspects of the project.

## Configuration Files

### .gitignore
Specifies files and directories that should not be tracked by Git:
- node_modules/
- Environment files
- Log files
- IDE configuration files
- OS generated files

### package.json (Root)
Contains project-level scripts and metadata:
- Project name, version, and description
- Scripts for running both frontend and backend
- Development dependencies (concurrently)

### package.json (Backend)
Contains backend-specific dependencies:
- express: Web framework
- mongoose: MongoDB ODM
- bcryptjs: Password hashing
- jsonwebtoken: JWT authentication
- cors: Cross-origin resource sharing

## File Purposes

### README.md
Main project documentation with:
- Project overview and features
- Technology stack
- Installation instructions
- Usage guidelines
- API endpoints
- Contribution information

### CHANGELOG.md
Tracks all notable changes to the project:
- Version history
- Added features
- Changed functionality
- Bug fixes

### LICENSE
MIT License file granting permissions for use, modification, and distribution.

### CONTRIBUTING.md
Guidelines for contributing to the project:
- Reporting bugs
- Suggesting enhancements
- Code contribution process
- Style guide

### CODE_OF_CONDUCT.md
Community guidelines for respectful collaboration:
- Expected behavior
- Unacceptable behavior
- Enforcement procedures

This structure provides a clean, organized approach to the project that makes it easy to navigate, understand, and contribute to.