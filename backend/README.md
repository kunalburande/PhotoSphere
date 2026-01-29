# Photo Portfolio & Booking Backend API

A professional Node.js/Express backend for a photography portfolio and booking platform with integrated e-commerce features.

## Features

- **User Management**: Registration, login, profile management with JWT authentication
- **Photography Services**: Create and manage photography services and products
- **Bookings System**: Schedule and manage photography sessions
- **E-commerce**: Shopping cart, order management, inventory tracking
- **Role-based Access**: Support for clients, photographers, and admins
- **Image Uploads**: Multer integration for product image management
- **Validation**: Express-validator for robust input validation
- **Database**: MongoDB with Mongoose ODM

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js 5.2.1
- **Database**: MongoDB with Mongoose 9.0.1
- **Authentication**: JWT (jsonwebtoken)
- **Password Security**: bcryptjs
- **File Uploads**: Multer
- **Validation**: express-validator
- **CORS**: Cross-origin resource sharing enabled

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas cloud)
- npm or yarn package manager

## Installation

### 1. Clone and Install Dependencies

```bash
# Backend

The backend is a Node.js + Express API that connects to MongoDB. Configure the `.env` file before running.

Example `.env`:
```
MONGODB_URI=mongodb://localhost:27017/photosphere
JWT_SECRET=your_secret_key
PORT=5000
CLIENT_URL=http://localhost:5173
```

Then edit `.env`:

```env
MONGODB_URI=mongodb://localhost:27017/photosphere
JWT_SECRET=your_secure_secret_key
PORT=5000
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

**MongoDB Options:**
**MongoDB Options:**
- **Local**: `mongodb://localhost:27017/photosphere`
- **Atlas Cloud**: `mongodb+srv://username:password@cluster.mongodb.net/photosphere?retryWrites=true&w=majority`

### 3. Seed Sample Data (Optional)

Populate the database with sample photographers, users, and products:

```bash
npm run seed
```

This creates:
- 2 sample photographers with portfolios
- 2 sample users (clients)
- 5 sample products (various categories)

**Sample Credentials (after seeding):**
- **Photographer**: `sarah@example.com` / `password123`
- **Client**: `john@example.com` / `password123`

## Running the Server

### Development Mode (with auto-reload)

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

The server will start on `http://localhost:5000` (or the port in `PORT` env var).

## API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - User login
- `GET /me` - Get current user (requires auth)
- `PUT /profile` - Update user profile (requires auth)

### Users (`/api/users`)
- `GET /photographers` - Get all photographers
- `GET /:id` - Get user profile by ID
- `PUT /profile` - Update own profile (requires auth)

### Products (`/api/products`)
- `GET /` - Get all products (with pagination, filtering, search)
- `GET /:id` - Get single product
- `POST /` - Create product (photographers only)
- `PUT /:id` - Update product (photographers only)
- `DELETE /:id` - Delete product (photographers only)
- `GET /photographer/:photographerId` - Get photographer's products

**Query Parameters for GET /:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 12)
- `category` - Filter by category (print, digital, service, package)
- `search` - Text search in title/description
- `photographer` - Filter by photographer ID

### Bookings (`/api/bookings`)
- `GET /` - Get user's bookings (requires auth)
- `GET /:id` - Get booking details (requires auth)
- `POST /` - Create new booking (requires auth)
- `PUT /:id/status` - Update booking status (photographers only)
- `PUT /:id/cancel` - Cancel booking (requires auth)

### Cart (`/api/cart`)
- `GET /` - Get user's cart (requires auth)
- `POST /add` - Add item to cart (requires auth)
- `PUT /update/:productId` - Update cart item quantity (requires auth)
- `DELETE /remove/:productId` - Remove item from cart (requires auth)
- `DELETE /clear` - Clear entire cart (requires auth)

### Orders (`/api/orders`)
- `GET /` - Get user's orders (requires auth)
- `GET /:id` - Get order details (requires auth)
- `POST /` - Create order from cart (requires auth)
- `PUT /:id/status` - Update order status (admins only)
- `PUT /:id/cancel` - Cancel order (requires auth)

## Authentication

The API uses JWT (JSON Web Tokens) for authentication.

**How to authenticate requests:**
1. Register or login to get a token
2. Include the token in the `Authorization` header:
   ```
   Authorization: Bearer <your_jwt_token>
   ```

Example:
```bash
curl -H "Authorization: Bearer eyJhbGc..." http://localhost:5000/api/auth/me
```

## File Structure

```
backend/
├── middleware/
│   └── auth.js          # JWT authentication middleware
├── models/
│   ├── User.js          # User schema
│   ├── Product.js       # Product schema
│   ├── Booking.js       # Booking schema
│   ├── Cart.js          # Shopping cart schema
│   └── Order.js         # Order schema
├── routes/
│   ├── auth.js          # Authentication routes
│   ├── users.js         # User routes
│   ├── products.js      # Product routes
│   ├── bookings.js      # Booking routes
│   ├── cart.js          # Cart routes
│   └── orders.js        # Order routes
├── uploads/             # Uploaded product images
├── server.js            # Express app setup
├── seed.js              # Database seeding script
├── package.json         # Dependencies
└── .env                 # Environment configuration
```

## Error Handling

The API returns standard HTTP status codes:
- `200 OK` - Successful request
- `201 Created` - Resource created
- `400 Bad Request` - Invalid input
- `401 Unauthorized` - Missing/invalid authentication
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource not found
- `500 Server Error` - Internal server error

All errors include a JSON response with a `message` field.

## Database Models

### User
- `name`, `email`, `password`, `role` (client/photographer/admin)
- `avatar`, `bio`, `location`, `website`
- `socialLinks` (instagram, facebook, twitter, linkedin)
- `isVerified`, `createdAt`, `updatedAt`

### Product
- `title`, `description`, `price`, `category`
- `images` array, `photographer` reference
- `tags`, `dimensions`, `paperType`, `frameType`
- `stock`, `isAvailable`, `createdAt`, `updatedAt`

### Booking
- `client`, `photographer` (user references)
- `service`, `date`, `time`, `duration`, `location`
- `status` (pending/confirmed/completed/cancelled)
- `price`, `paymentStatus`, `notes`

### Cart
- `user` reference, `items` array of products
- `total` (auto-calculated)
- `createdAt`, `updatedAt`

### Order
- `user` reference, `items` array
- `total`, `shippingAddress`, `billingAddress`
- `paymentMethod`, `paymentStatus`
- `orderStatus`, `trackingNumber`

## Security Notes

⚠️ **Before deploying to production:**

1. Change `JWT_SECRET` to a strong random string
2. Use HTTPS for all connections
3. Set `CLIENT_URL` to your production frontend domain
4. Use MongoDB Atlas with network access controls
5. Implement rate limiting
6. Add input sanitization for XSS prevention
7. Enable CORS for specific domains only
8. Use environment-specific configurations

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally or provide correct Atlas URI
- Check `MONGODB_URI` in `.env`

### Port Already in Use
- Change `PORT` in `.env` or kill the existing process

### Image Upload Fails
- Ensure `uploads/` directory exists and has write permissions
- Check file size doesn't exceed 5MB
- Verify file is an image (jpeg, jpg, png, gif)

### CORS Errors
- Verify `CLIENT_URL` matches your frontend origin
- Frontend should be at `http://localhost:5173` for Vite development

## License

ISC

## Support

For issues or questions, please check the frontend documentation or contact the development team.
