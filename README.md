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

## Prerequisites

Before running the project, make sure you have installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **npm** (comes with Node.js) or **yarn**

## Installation & Setup

### Step 1: Clone/Download the Project
```bash
cd minor2  # Navigate to project directory
```

### Step 2: Setup Backend (Server)

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
   - Copy `.env.example` to `.env` (or create a new `.env` file)
   - On Windows (PowerShell):
     ```powershell
     Copy-Item .env.example .env
     ```
   - On Mac/Linux:
     ```bash
     cp .env.example .env
     ```

4. Configure environment variables:
   Open `.env` file and update if needed:
   ```
   MONGODB_URI=mongodb://localhost:27017/krishi-vridhi
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   PORT=5000
   NODE_ENV=development
   ```

5. Start MongoDB:
   - **Windows**: Make sure MongoDB service is running (usually starts automatically)
   - **Mac/Linux**: Run `mongod` or start MongoDB service
   - Or use MongoDB Atlas (cloud) and update `MONGODB_URI`

6. Seed the database (create test users and data):
```bash
npm run seed
```

7. Start the server:
```bash
npm run dev
```

You should see:
```
MongoDB connected
Server running on port 5000
```

**Keep this terminal window open!**

### Step 3: Setup Frontend (Client)

1. Open a **new terminal window** (keep server running)

2. Navigate to client directory:
```bash
cd client
```

3. Install dependencies:
```bash
npm install
```

4. Start the React app:
```bash
npm start
```

The browser should automatically open at `http://localhost:3000`

## Quick Start Guide

### Complete Setup Commands:

**Terminal 1 - Backend:**
```bash
cd server
npm install
# Create .env file with the content from .env.example
npm run seed      # Seed database with test data
npm run dev       # Start server (runs on port 5000)
```

**Terminal 2 - Frontend:**
```bash
cd client
npm install
npm start         # Start React app (runs on port 3000)
```

## Test Credentials

After running `npm run seed`, you can login with:

**Farmer Account:**
- Email: `farmer1@example.com`
- Password: `password123`

**Consumer Account:**
- Email: `consumer1@example.com`
- Password: `password123`

**Admin Account:**
- Email: `admin@example.com`
- Password: `admin123`

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is installed and running
- Check if MongoDB service is running: `mongod --version`
- Try alternative: Use MongoDB Atlas (cloud) and update connection string

### Port Already in Use
- If port 5000 is busy, change `PORT` in `.env` file
- If port 3000 is busy, React will ask to use another port

### Module Not Found Errors
- Delete `node_modules` folder and `package-lock.json`
- Run `npm install` again

### Database Not Seeded
- Make sure MongoDB is running
- Run `npm run seed` again in server directory

### Login Not Working
- Ensure backend server is running on port 5000
- Check browser console for errors
- Verify `.env` file exists with `JWT_SECRET` configured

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
