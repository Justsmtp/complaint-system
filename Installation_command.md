# Complete Installation Commands

Follow these exact commands in order to set up the project from scratch.

## ⚠️ Prerequisites Check

Before starting, verify you have the required software:

```bash
# Check Node.js version (should be v14 or higher)
node --version

# Check npm version
npm --version

# Check if MongoDB is installed (for local setup)
mongod --version
```

If any command fails, install the missing software first.

---

## 📂 STEP 1: CREATE PROJECT STRUCTURE

```bash
# Create main project folder
mkdir community-complaint-system
cd community-complaint-system

# Create backend and frontend folders
mkdir backend
mkdir frontend
```

---

## 🔧 STEP 2: BACKEND SETUP

### 2.1 Initialize Backend

```bash
# Navigate to backend
cd backend

# Initialize npm
npm init -y
```

### 2.2 Install Backend Dependencies

```bash
# Install production dependencies
npm install express mongoose dotenv bcryptjs jsonwebtoken multer cors

# Install development dependencies
npm install --save-dev nodemon jest supertest
```

### 2.3 Create Backend Folder Structure

**For Windows (Command Prompt):**
```bash
mkdir config
mkdir models
mkdir routes
mkdir controllers
mkdir middleware
mkdir uploads
mkdir utils
```

**For Mac/Linux/Git Bash:**
```bash
mkdir -p config models routes controllers middleware uploads utils
```

### 2.4 Create Backend Files

Create these files in the backend folder (copy content from the artifacts):

1. `server.js`
2. `.env`
3. `package.json` (update scripts section)
4. `models/User.js`
5. `models/Complaint.js`
6. `controllers/authController.js`
7. `controllers/complaintController.js`
8. `controllers/userController.js`
9. `middleware/authMiddleware.js`
10. `middleware/errorMiddleware.js`
11. `middleware/uploadMiddleware.js`
12. `routes/authRoutes.js`
13. `routes/complaintRoutes.js`
14. `routes/userRoutes.js`

### 2.5 Start MongoDB (if using local installation)

**Windows:**
```bash
# Start MongoDB service
net start MongoDB
```

**Mac:**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

### 2.6 Start Backend Server

```bash
# Make sure you're in the backend folder
npm run dev
```

✅ You should see: "✅ Connected to MongoDB" and "🚀 Server running on port 5000"

---

## 🎨 STEP 3: FRONTEND SETUP

Open a **NEW TERMINAL WINDOW** (keep backend running).

### 3.1 Navigate to Frontend

```bash
# From the project root
cd frontend
```

### 3.2 Initialize Frontend with Vite

```bash
# Create Vite React app
npm create vite@latest . -- --template react

# When prompted:
# - Select "React"
# - Select "JavaScript"
```

### 3.3 Install Frontend Dependencies

```bash
# Install required packages
npm install react-router-dom axios
```

### 3.4 Create Frontend Folder Structure

**For Windows (Command Prompt):**
```bash
cd src
mkdir components
mkdir pages
mkdir context
mkdir services
cd ..
```

**For Mac/Linux/Git Bash:**
```bash
mkdir -p src/components src/pages src/context src/services
```

### 3.5 Create Frontend Files

Create these files in the frontend/src folder:

1. `main.jsx`
2. `App.jsx`
3. `index.css`
4. `context/AuthContext.jsx`
5. `services/api.js`
6. `components/Navbar.jsx`
7. `components/ComplaintCard.jsx`
8. `components/AdminComplaintCard.jsx`
9. `pages/Home.jsx`
10. `pages/Login.jsx`
11. `pages/Register.jsx`
12. `pages/SubmitComplaint.jsx`
13. `pages/MyComplaints.jsx`
14. `pages/AdminDashboard.jsx`
15. `pages/NotFound.jsx`

Also create:
- `frontend/index.html`
- `frontend/vite.config.js`

### 3.6 Start Frontend Server

```bash
# Make sure you're in the frontend folder
npm run dev
```

✅ You should see: "Local: http://localhost:3000"

---

## 🎯 STEP 4: VERIFY INSTALLATION

### 4.1 Check Backend Health

Open browser and visit:
```
http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

### 4.2 Check Frontend

Open browser and visit:
```
http://localhost:3000
```

You should see the home page.

---

## 👤 STEP 5: CREATE ADMIN USER

### Option 1: Using curl (Terminal)

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@example.com",
    "password": "admin123",
    "role": "admin"
  }'
```

### Option 2: Using PowerShell (Windows)

```powershell
$body = @{
    name = "Admin User"
    email = "admin@example.com"
    password = "admin123"
    role = "admin"
} | ConvertTo-Json

Invoke-RestMethod -Uri http://localhost:5000/api/auth/register -Method Post -Body $body -ContentType "application/json"
```

### Option 3: Using MongoDB Shell

```bash
# Open MongoDB shell
mongosh

# Use the database
use complaint-system

# Update user role
db.users.updateOne(
  { email: "youremail@example.com" },
  { $set: { role: "admin" } }
)

# Exit
exit
```

---

## 🧪 STEP 6: TEST THE APPLICATION

### 6.1 Register a Regular User

1. Go to http://localhost:3000/register
2. Fill in the form:
   - Name: Test User
   - Email: test@example.com
   - Password: test123
   - Confirm Password: test123
3. Click Register

### 6.2 Login

1. You'll be automatically logged in
2. Or go to http://localhost:3000/login
3. Use your credentials

### 6.3 Submit a Complaint

1. Click "Submit Complaint" in navbar
2. Fill the form:
   - Full Name: Test User
   - Location: Ikeja, Lagos
   - Category: Roads
   - Description: Large pothole on Allen Avenue
   - Image: (optional, select an image)
3. Click "Submit Complaint"

### 6.4 View Your Complaints

1. Click "My Complaints" in navbar
2. You should see your submitted complaint

### 6.5 Test Admin Dashboard

1. Logout
2. Login with admin credentials
3. Click "Admin Dashboard"
4. You should see all complaints
5. Try updating complaint status

---

## 📦 STEP 7: PREPARE FOR DEPLOYMENT (Optional)

### 7.1 Create .gitignore

In the project root, create `.gitignore`:

```bash
# In project root
echo "node_modules/" > .gitignore
echo ".env" >> .gitignore
echo "uploads/*" >> .gitignore
echo "dist/" >> .gitignore
echo ".DS_Store" >> .gitignore
```

### 7.2 Initialize Git Repository

```bash
# In project root
git init
git add .
git commit -m "Initial commit: Community Complaint System"
```

### 7.3 Create GitHub Repository

```bash
# Create repository on GitHub, then:
git remote add origin https://github.com/yourusername/complaint-system.git
git branch -M main
git push -u origin main
```

---

## 🐛 TROUBLESHOOTING COMMANDS

### Backend Issues

```bash
# Check if port 5000 is in use (Windows)
netstat -ano | findstr :5000

# Check if port 5000 is in use (Mac/Linux)
lsof -i :5000

# Kill process using port 5000 (Windows)
taskkill /PID <PID> /F

# Kill process using port 5000 (Mac/Linux)
kill -9 <PID>

# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### MongoDB Issues

```bash
# Check MongoDB status (Windows)
sc query MongoDB

# Check MongoDB status (Mac)
brew services list

# Check MongoDB status (Linux)
sudo systemctl status mongod

# Restart MongoDB (Windows)
net stop MongoDB
net start MongoDB

# Restart MongoDB (Mac)
brew services restart mongodb-community

# Restart MongoDB (Linux)
sudo systemctl restart mongod
```

### Frontend Issues

```bash
# Clear Vite cache
rm -rf node_modules/.vite

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## ✅ VERIFICATION CHECKLIST

After setup, verify:

- [ ] Backend server running on http://localhost:5000
- [ ] Frontend server running on http://localhost:3000
- [ ] MongoDB connected successfully
- [ ] Can register a new user
- [ ] Can login with credentials
- [ ] Can submit a complaint
- [ ] Can view own complaints
- [ ] Admin can access dashboard
- [ ] Admin can update complaint status
- [ ] Images upload successfully

---

## 🎉 SUCCESS!

If all checks pass, your application is ready! You can now:

1. Start developing new features
2. Customize the design
3. Deploy to production
4. Add more functionality

For deployment instructions, see `DEPLOYMENT_GUIDE.md`

---

## 📞 NEED HELP?

If you encounter issues:

1. Check error messages in terminal
2. Verify all files are created correctly
3. Ensure all dependencies are installed
4. Check MongoDB is running
5. Review the API documentation
6. Check the troubleshooting section

**Happy Coding! 🚀**