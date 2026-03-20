# NG Booking

A Node.js-based room booking management system with image upload capabilities.

## Features

- Room booking management
- User booking tracking
- Image upload functionality using Cloudinary
- RESTful API endpoints
- MongoDB database integration

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **File Storage**: Cloudinary
- **Middleware**: Multer for file uploads, CORS
- **Environment**: dotenv for configuration

## Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd ngbooking
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory with the following variables:

   ```
   PORT=4040
   MONGODB_URI=your_mongodb_connection_string
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   ```

4. Start the development server:
   ```bash
   npm start
   ```

The server will run on the port specified in your `.env` file (default: 3000).

## API Endpoints

1. Bookings

- `GET /api/book/bookings` - Get all bookings

2. Room Booking

- `POST /api/refactor/book-room` - Book a room

3. Image Upload

- `POST /api/upload-image` - Upload an image (multipart/form-data with 'image' field)

### General

- `GET /api` - API status check

## Project Structure

```
src/
├── config/
│   └── cloudinary.js          # Cloudinary configuration
├── controllers/
│   ├── booking.controller.js      # Booking management
│   ├── noofbookings.controller.js # Booking counts per room
│   ├── refactor.controller.js     # Room booking logic
│   └── upload.controller.js       # Image upload handling
├── lib/                        # Utility libraries
├── middleware/
│   └── upload.js               # Multer upload middleware
├── models/
│   ├── Bookings.js             # Booking model
│   └── Room.js                 # Room model
├── routes/
│   ├── booking.route.js        # Booking routes
│   ├── refactor.route.js       # Booking/refactor routes
│   └── upload.route.js         # Upload routes
└── server.js                   # Main server file
```

## Usage

1. Ensure MongoDB is running and configured
2. Set up Cloudinary account and credentials
3. Start the server with `npm start`
4. Use API endpoints to manage bookings and uploads
