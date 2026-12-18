# Hotel Room Booking Management System

## Full Stack Development - Mid Term Assessment

### Technology Stack
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST API

## 1. Project Description
This backend application manages hotel rooms using Node.js, Express.js and MongoDB.

## 2. Room Details

| Field | Description |
|---|---|
| roomNumber | Unique room number |
| roomType | single, double or deluxe |
| pricePerNight | Room price per night |
| capacity | Maximum number of guests |
| amenities | List of facilities |
| status | available or maintenance |
| createdAt | Room creation date |

## 3. Installation and Setup

Requirements: Node.js, npm and MongoDB.

Install dependencies:

    npm install

Create a .env file containing:

    PORT=5001
    MONGO_URI=mongodb://127.0.0.1:27017/hotel_booking_db

Start development server:

    npm run dev

Start production server:

    npm start

## 4. API Endpoints

Base URL: http://localhost:5001

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API home |
| GET | /api/health | Health check |
| POST | /api/rooms | Create room |
| GET | /api/rooms | Get all rooms |
| GET | /api/rooms/:id | Get room by ID |
| PUT | /api/rooms/:id | Update room |
| DELETE | /api/rooms/:id | Delete room |

## 5. Room Creation Example

POST /api/rooms

    {
      "roomNumber": "101",
      "roomType": "single",
      "pricePerNight": 1500,
      "capacity": 1,
      "amenities": ["WiFi", "AC", "TV"],
      "status": "available"
    }

## 6. Filtering and Pagination

- /api/rooms?roomType=double
- /api/rooms?status=available
- /api/rooms?page=1&limit=5

Page must be positive and limit must be between 1 and 100.

## 7. Validations

- Room number is required and unique.
- Room type must be single, double or deluxe.
- Price must be greater than zero.
- Capacity must be a positive whole number.
- Amenities cannot contain empty values.
- Status must be available or maintenance.
- Invalid MongoDB IDs are rejected.
- Duplicate room numbers return HTTP 409.
- Invalid room data returns HTTP 400.

## 8. HTTP Status Codes

| Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Room created |
| 400 | Invalid input |
| 404 | Room not found |
| 409 | Duplicate room number |
| 500 | Internal server error |

## 9. Project Structure

    src/
      config/db.js
      controllers/roomController.js
      models/Room.js
      routes/roomRoutes.js
      app.js
    server.js
    package.json
    package-lock.json
    .gitignore
    ASSESSMENT_README.md

## 10. Testing

Room creation, retrieval, updating and deletion have been tested, along with validation, duplicate room numbers, filtering and pagination.

## 11. Database

Database: hotel_booking_db

Collection: rooms

MongoDB stores room records using Mongoose schemas and validation.

---

Developed for the Full Stack Development Mid Term Assessment.


## Module 2: Customer Management

### Customer Details

| Field | Description |
|---|---|
| customerName | Customer's full name |
| email | Unique email address |
| phone | Contact number |
| address | Customer's address |
| idProofType | aadhaar, passport or driving_license |
| createdAt | Registration date |

### Customer REST API Endpoints

Base URL: http://localhost:5001/api/customers

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/customers | Register a customer |
| GET | /api/customers | Retrieve all customers |
| GET | /api/customers/:id | Retrieve customer by ID |
| PUT | /api/customers/:id | Update customer details |
| DELETE | /api/customers/:id | Delete a customer |

### Customer Validations

- Customer name is required and must contain 2 to 100 characters.
- Email is required, must have a valid format and must be unique.
- Email is stored in lowercase.
- Phone number is required and must contain 10 to 15 digits, optionally starting with +.
- Address is required and must contain 5 to 300 characters.
- ID proof type must be aadhaar, passport or driving_license.
- Invalid MongoDB IDs return HTTP 400.
- Missing customers return HTTP 404.
- Duplicate email addresses return HTTP 409.
- Update requests must contain at least one valid customer field.
- Update requests run schema validations.
- Registration date is generated automatically and cannot be changed through the API.
- Customer listing supports pagination using page and limit parameters.
- Actual ID proof numbers are not collected or stored by this module.


## Module 3: Room Booking Management

### Booking Details

| Field | Description |
|---|---|
| customerId | Reference to Customer model |
| roomId | Reference to Room model |
| checkInDate | Customer check-in date |
| checkOutDate | Customer check-out date |
| numberOfGuests | Number of guests |
| totalAmount | Calculated booking amount |
| bookingStatus | confirmed or cancelled |
| bookingDate | Booking creation date |

### Booking REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/bookings | Create a room booking |
| GET | /api/bookings | Retrieve all bookings |
| GET | /api/bookings/:id | Retrieve booking by ID |
| GET | /api/bookings/customer/:customerID | Retrieve bookings by customer |
| PUT | /api/bookings/:id/cancel | Cancel a booking |

### Booking Validations and Rules

- Customer ID and room ID must be valid MongoDB IDs and refer to existing records.
- Check-in and check-out dates are required and must be valid.
- Check-out must be later than check-in.
- Number of guests must be a positive whole number.
- Guest count cannot exceed room capacity.
- Rooms under maintenance cannot be booked.
- Confirmed bookings for the same room cannot overlap.
- Cancelled bookings do not block room availability.
- Total amount is calculated by the server using room price multiplied by the number of nights.
- Booking status is initially confirmed.
- A cancelled booking cannot be cancelled again.
- Booking date is generated automatically.
- Booking listing supports pagination.
- Customer and room details are populated in booking responses.

### Frontend Dashboard

Open http://localhost:5001/ to use the dashboard.

The frontend provides room creation, customer registration, booking creation, booking listing and booking cancellation.
