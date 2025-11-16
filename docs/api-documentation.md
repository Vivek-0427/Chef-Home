# API Documentation

## Base URL
`http://localhost:5000/api`

## Authentication

### Register User
- **URL**: `/auth/register`
- **Method**: `POST`
- **Auth required**: No
- **Data constraints**:
  ```json
  {
    "name": "[string]",
    "email": "[string]",
    "phone": "[string]",
    "password": "[string]",
    "userType": "customer|chef",
    "chefCode": "[string]", // Required for chef registration
    "address": "[string]" // Required for customer registration
  }
  ```
- **Success Response**:
  - **Code**: `201 CREATED`
  - **Content**: `{ "message": "User registered successfully" }`

### Login User
- **URL**: `/auth/login`
- **Method**: `POST`
- **Auth required**: No
- **Data constraints**:
  ```json
  {
    "email": "[string]",
    "password": "[string]",
    "userType": "customer|chef"
  }
  ```
- **Success Response**:
  - **Code**: `200 OK`
  - **Content**: 
    ```json
    {
      "token": "[JWT token]",
      "user": {
        "id": "[user id]",
        "name": "[user name]",
        "email": "[user email]",
        "userType": "customer|chef"
      }
    }
    ```

## Chefs

### Get All Chefs
- **URL**: `/chefs`
- **Method**: `GET`
- **Auth required**: No
- **Query Parameters**:
  - `search`: Search query for chef specialty or name
- **Success Response**:
  - **Code**: `200 OK`
  - **Content**: Array of chef objects

### Get Chef by ID
- **URL**: `/chefs/:id`
- **Method**: `GET`
- **Auth required**: No
- **Success Response**:
  - **Code**: `200 OK`
  - **Content**: Chef object

### Add Review to Chef
- **URL**: `/chefs/:id/reviews`
- **Method**: `POST`
- **Auth required**: Yes (Customer)
- **Data constraints**:
  ```json
  {
    "rating": "[number 1-5]",
    "comment": "[string]"
  }
  ```
- **Success Response**:
  - **Code**: `200 OK`
  - **Content**: `{ "message": "Review added successfully", "chef": "[chef object]" }`

## Bookings

### Create Booking
- **URL**: `/bookings`
- **Method**: `POST`
- **Auth required**: Yes (Customer)
- **Data constraints**:
  ```json
  {
    "chefId": "[chef id]",
    "date": "[date string]",
    "time": "[time string]",
    "cuisine": "[string]",
    "guests": "[number]",
    "customerLocation": "[string]"
  }
  ```
- **Success Response**:
  - **Code**: `201 CREATED`
  - **Content**: `{ "message": "Booking created successfully", "booking": "[booking object]" }`

### Get Customer Bookings
- **URL**: `/bookings/customer`
- **Method**: `GET`
- **Auth required**: Yes (Customer)
- **Success Response**:
  - **Code**: `200 OK`
  - **Content**: Array of booking objects with chef information

### Get Chef Bookings
- **URL**: `/bookings/chef`
- **Method**: `GET`
- **Auth required**: Yes (Chef)
- **Success Response**:
  - **Code**: `200 OK`
  - **Content**: Array of booking objects with customer information

### Update Booking Status
- **URL**: `/bookings/:id/status`
- **Method**: `PATCH`
- **Auth required**: Yes (Chef)
- **Data constraints**:
  ```json
  {
    "status": "pending|accepted|rejected|completed"
  }
  ```
- **Success Response**:
  - **Code**: `200 OK`
  - **Content**: `{ "message": "Booking status updated", "booking": "[booking object]" }`

## Chef Dashboard

### Get Chef Statistics
- **URL**: `/chef/stats`
- **Method**: `GET`
- **Auth required**: Yes (Chef)
- **Success Response**:
  - **Code**: `200 OK`
  - **Content**: 
    ```json
    {
      "totalBookings": "[number]",
      "thisMonthBookings": "[number]",
      "rating": "[number]"
    }
    ```

## Error Responses

All error responses follow this format:
```json
{
  "message": "[error message]",
  "error": "[error details]" // Optional
}
```

Common HTTP status codes:
- `400`: Bad Request - Invalid input data
- `401`: Unauthorized - Missing or invalid authentication
- `403`: Forbidden - User not authorized for this action
- `404`: Not Found - Resource not found
- `500`: Internal Server Error - Server-side error