# Quick Setup Guide - Krishi Vridhi

## 🚀 Quick Start (5 Minutes)

### Prerequisites Check
- ✅ Node.js installed? Run: `node --version`
- ✅ MongoDB installed? Run: `mongod --version`
- ✅ npm installed? Run: `npm --version`

---

## 📦 Installation Steps

### 1. Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file
# Windows PowerShell:
Copy-Item .env.example .env

# Windows CMD:
copy .env.example .env

# Mac/Linux:
cp .env.example .env

# Edit .env file and set:
# MONGODB_URI=mongodb://localhost:27017/krishi-vridhi
# JWT_SECRET=any_random_string_here
# PORT=5000

# Start MongoDB (if not running)
# Windows: MongoDB service should be running automatically
# Mac/Linux: mongod

# Seed database with test data
npm run seed

# Start server
npm run dev
```

✅ Backend should now be running on `http://localhost:5000`

---

### 2. Frontend Setup

**Open a NEW terminal window** (keep backend running)

```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Start React app
npm start
```

✅ Frontend should now open in browser at `http://localhost:3000`

---

## 🎯 What to Expect

### Backend Terminal Output:
```
MongoDB connected
Seed data created successfully!
Server running on port 5000
```

### Frontend Terminal Output:
```
Compiled successfully!
You can now view krishi-vridhi-client in the browser.
  Local:            http://localhost:3000
```

---

## 🔑 Login Credentials

After seeding, use these credentials:

| Role | Email | Password |
|------|-------|----------|
| Farmer | farmer1@example.com | password123 |
| Consumer | consumer1@example.com | password123 |
| Admin | admin@example.com | admin123 |

---

## 🛠️ Common Issues & Solutions

### Issue: "MongoDB connection failed"
**Solution:**
1. Check if MongoDB is running: `mongod --version`
2. Start MongoDB service
3. Or use MongoDB Atlas (cloud) - update `.env` file

### Issue: "Port 5000 already in use"
**Solution:**
- Change `PORT=5000` to `PORT=5001` in `.env` file
- Update frontend proxy if needed

### Issue: "Module not found"
**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: "Cannot login"
**Solution:**
1. Ensure backend is running
2. Check `.env` file has `JWT_SECRET` set
3. Run `npm run seed` to create test users
4. Check browser console for errors

---

## 📝 File Structure

```
minor2/
├── server/
│   ├── .env              # Environment variables (create this)
│   ├── .env.example      # Example env file
│   ├── server.js         # Main server file
│   ├── seed.js           # Database seeding script
│   ├── models/           # Database models
│   └── routes/           # API routes
│
└── client/
    ├── src/
    │   ├── pages/        # React pages
    │   ├── components/   # React components
    │   └── utils/        # Utilities (axios config)
    └── package.json
```

---

## 🎓 Next Steps

1. ✅ Login with test credentials
2. ✅ Explore the Marketplace (24 products)
3. ✅ Check Educational Portal (19 articles)
4. ✅ Try Donation Hub
5. ✅ View Consumer Dashboard (orders)

---

## 📞 Need Help?

1. Check terminal output for errors
2. Check browser console (F12)
3. Verify MongoDB is running
4. Verify both servers are running (port 3000 and 5000)
5. Try re-seeding database: `npm run seed`

---

**Happy Coding! 🚀**

