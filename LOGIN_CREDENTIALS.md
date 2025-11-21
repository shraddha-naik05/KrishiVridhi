# Login Credentials - Krishi Vridhi Platform

## Sample Test Accounts

Use these credentials to test different user roles in the application.

### 🌾 Farmer Account
**Email:** `farmer1@example.com`  
**Password:** `password123`  
**Dashboard:** `/farmer-dashboard`  
**Access:** Can add, edit, and manage products

**Alternative Farmer:**  
**Email:** `farmer2@example.com`  
**Password:** `password123`

---

### 🛒 Consumer Account
**Email:** `consumer1@example.com`  
**Password:** `password123`  
**Dashboard:** `/consumer-dashboard`  
**Access:** Can browse marketplace, add to cart, place orders

**Alternative Consumer:**  
**Email:** `consumer2@example.com`  
**Password:** `password123`

---

### 📚 Student Account
**Email:** `student1@example.com`  
**Password:** `password123`  
**Dashboard:** `/education`  
**Access:** Can access educational resources and learning materials

**Alternative Student:**  
**Email:** `student2@example.com`  
**Password:** `password123`

---

### 👨‍💼 Admin Account
**Email:** `admin@example.com`  
**Password:** `admin123`  
**Dashboard:** `/admin`  
**Access:** Full administrative access to manage users, products, and platform

---

## Quick Start

1. **Start the server:**
   ```bash
   cd server
   npm start
   ```

2. **Seed the database (if not already done):**
   ```bash
   cd server
   npm run seed
   ```

3. **Start the client:**
   ```bash
   cd client
   npm start
   ```

4. **Login:**
   - Navigate to `http://localhost:3000/login`
   - Use any of the credentials above
   - You will be automatically redirected to your role-specific dashboard

---

## Troubleshooting

### "Invalid email or password" Error

1. **Make sure database is seeded:**
   ```bash
   cd server
   npm run seed
   ```

2. **Check server is running:**
   - Server should be running on `http://localhost:5000`
   - Check console for any errors

3. **Verify environment variables:**
   - Ensure `JWT_SECRET` is set in `server/.env`
   - Ensure `MONGODB_URI` is set in `server/.env`

4. **Check email format:**
   - Use exact email as shown (case-sensitive)
   - No extra spaces

5. **Verify password:**
   - Use exact password as shown
   - No extra spaces or characters

### Database Connection Issues

If you see connection errors:
1. Make sure MongoDB is running
2. Check `MONGODB_URI` in `server/.env`
3. Verify MongoDB connection string format

---

## Notes

- All passwords are hashed using bcrypt before storage
- JWT tokens expire after 7 days
- Users are automatically redirected to their role-specific dashboard after login
- If you're redirected from a protected route, you'll be sent back after login

