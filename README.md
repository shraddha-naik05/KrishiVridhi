# Krishi Vridhi - Agricultural Marketplace Platform

A comprehensive MERN stack application connecting farmers directly with consumers while providing educational resources and a donation program for surplus produce.

## Features

### 1. Farmer Module
- User registration and profile management
- Product listing with images and details
- Real-time sales tracking
- Direct consumer orders
- Donation management

### 2. Consumer Module
- Browse fresh farm products
- Place and track orders
- Direct communication with farmers
- Payment integration ready

### 3. Educational Portal
- Tutorials on modern farming techniques
- Agricultural articles and resources
- Video learning content
- Categorized learning materials

### 4. Donation Hub
- Donate surplus produce
- NGO and food bank connections
- Transparent redistribution tracking
- Impact metrics

### 5. Admin Panel
- User management and verification
- Order and analytics dashboard
- Content moderation
- System monitoring

## Tech Stack

### Backend
- Node.js & Express.js
- MongoDB
- JWT Authentication
- Bcrypt for password hashing

### Frontend
- React.js
- React Router for navigation
- Axios for API calls
- Tailwind CSS for styling
- React Icons

## Installation

### Server Setup
```bash
cd server
npm install
npm run dev
```

### Client Setup
```bash
cd client
npm install
npm start
```

## Environment Variables

Create `.env` file in server directory:
```
MONGODB_URI=mongodb://localhost:27017/krishi-vridhi
JWT_SECRET=your_jwt_secret_key_here
PORT=5000
NODE_ENV=development
```

## API Endpoints

### Authentication
- POST `/api/auth/register` - User registration
- POST `/api/auth/login` - User login

### Products
- GET `/api/products` - List all products
- POST `/api/products` - Create product (Farmer only)
- PUT `/api/products/:id` - Update product
- DELETE `/api/products/:id` - Delete product

### Orders
- POST `/api/orders` - Place order
- GET `/api/orders/consumer/:id` - Consumer orders
- GET `/api/orders/farmer/:id` - Farmer orders
- PUT `/api/orders/:id/status` - Update order status

### Donations
- POST `/api/donations` - Create donation
- GET `/api/donations` - List donations
- PUT `/api/donations/:id/assign` - Assign to NGO

### Education
- GET `/api/education` - List educational content
- POST `/api/education` - Create content (Admin)

### Admin
- GET `/api/admin/users` - List all users
- GET `/api/admin/analytics` - Platform analytics
- PUT `/api/admin/users/:id/verify` - Verify user

## Future Enhancements

- Payment gateway integration (Stripe/Razorpay)
- Real-time notifications
- Video call between farmers and consumers
- AI-based crop recommendation
- Advanced analytics dashboard
- Mobile app development
- Weather integration
- Supply chain tracking

## Contributing

Contributions are welcome! Please follow the existing code structure and submit pull requests.

## License

MIT License
