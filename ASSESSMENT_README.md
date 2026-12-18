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
