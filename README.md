# Community Complaint Reporting System

A full-stack MERN application that allows Nigerian citizens to report and track community issues such as bad roads, broken streetlights, water problems, security concerns, and more.

## 🌟 Features

### For Users
- **User Registration & Authentication** - Secure JWT-based authentication
- **Submit Complaints** - Report issues with detailed descriptions and images
- **Track Complaints** - Monitor the status of submitted complaints
- **Filter & Search** - Filter complaints by category and status
- **Responsive Design** - Works seamlessly on mobile and desktop

### For Admins
- **Dashboard** - Overview of all complaints with statistics
- **Status Management** - Update complaint status (Pending → In Progress → Resolved)
- **Advanced Filters** - Sort and filter by multiple criteria
- **User Management** - View complaint submitters and their details

## 🛠 Tech Stack

### Frontend
- **React 18** - UI library
- **React Router v6** - Client-side routing
- **Axios** - HTTP client
- **Vite** - Build tool and dev server
- **CSS3** - Custom styling

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Multer** - File upload handling

## 📋 Prerequisites

Before you begin, ensure you have installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** - [Download](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- **npm** or **yarn** - Package manager (comes with Node.js)
- **Git** - [Download](https://git-scm.com/) (optional but recommended)

## 🚀 Quick Start

### 1. Clone or Download the Project

```bash
# If using Git
git clone <repository-url>
cd community-complaint-system

# Or download and extract the ZIP file
```

### 2. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file
# Copy the following into backend/.env:
PORT=5000
MONGODB_URI=mongodb://localhost:27017/complaint-system
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=30d
NODE_ENV=development

# Create uploads folder
mkdir uploads

# Start the server
npm run dev
```

The backend should now be running on `http://localhost:5000`

### 3. Frontend Setup

Open a **new terminal window** (keep backend running):

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend should now be running on `http://localhost:3000`

### 4. Access the Application

Open your browser and visit: `http://localhost:3000`

## 👤 Creating an Admin Account

### Option 1: During Registration
When registering, you can include `"role": "admin"` in the registration request body.

### Option 2: Via API
Use Postman or any API client:

**POST** `http://localhost:5000/api/auth/register`

**Body:**
```json
{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "admin123",
  "role": "admin"
}
```

### Option 3: Via MongoDB
1. Register normally as a user
2. Open MongoDB Compass or shell
3. Find your user in the `users` collection
4. Change the `role` field from `"user"` to `"admin"`

## 📁 Project Structure

```
community-complaint-system/
├── backend/
│   ├── controllers/        # Request handlers
│   ├── middleware/         # Custom middleware (auth, error, upload)
│   ├── models/            # Mongoose schemas
│   ├── routes/            # API routes
│   ├── uploads/           # Uploaded images
│   ├── .env              # Environment variables
│   ├── package.json      # Backend dependencies
│   └── server.js         # Entry point
└── frontend/
    ├── src/
    │   ├── components/   # Reusable components
    │   ├── context/      # React context (Auth)
    │   ├── pages/        # Page components
    │   ├── services/     # API service layer
    │   ├── App.jsx       # Main app component
    │   ├── main.jsx      # Entry point
    │   └── index.css     # Global styles
    ├── index.html        # HTML template
    ├── vite.config.js    # Vite configuration
    └── package.json      # Frontend dependencies
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Complaints
- `POST /api/complaints` - Submit complaint (protected)
- `GET /api/complaints` - Get all complaints (admin only)
- `GET /api/complaints/:id` - Get single complaint (protected)
- `PUT /api/complaints/:id/status` - Update status (admin only)
- `DELETE /api/complaints/:id` - Delete complaint (admin only)

### User
- `GET /api/user/:id/complaints` - Get user's complaints (protected)

See [API Documentation](./API_DOCUMENTATION.md) for detailed information.

## 🎨 Category Types

The system supports the following complaint categories:
- 🛣️ **Roads** - Potholes, damaged roads, road safety
- 💡 **Electricity** - Power outages, broken streetlights
- 💧 **Water** - Water supply issues, leaking pipes
- 🗑️ **Waste** - Dirty gutters, uncollected waste
- 🛡️ **Security** - Safety concerns, suspicious activities
- 📋 **Others** - Any other community issues

## 🔐 Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - Bcrypt encryption for passwords
- **Protected Routes** - Route guards for authenticated users
- **Admin Authorization** - Separate admin-only routes
- **Input Validation** - Server-side validation for all inputs
- **File Upload Restrictions** - Size and type validation for images

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 📦 Deployment

### Backend (Render)
1. Push code to GitHub
2. Create account on [Render](https://render.com)
3. Create new Web Service
4. Connect GitHub repository
5. Set environment variables
6. Deploy

### Frontend (Vercel)
1. Push code to GitHub
2. Create account on [Vercel](https://vercel.com)
3. Import GitHub repository
4. Configure build settings
5. Deploy

### Database (MongoDB Atlas)
1. Create account on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create cluster (free tier available)
3. Whitelist IP addresses
4. Get connection string
5. Update MONGODB_URI in backend .env

See [Deployment Guide](./DEPLOYMENT_GUIDE.md) for detailed instructions.

## 🐛 Common Issues & Solutions

### Backend won't start
- Ensure MongoDB is running
- Check if port 5000 is available
- Verify .env file exists and is properly configured

### Frontend can't connect to backend
- Ensure backend is running on port 5000
- Check proxy configuration in vite.config.js
- Verify CORS is enabled on backend

### Image upload fails
- Ensure `uploads` folder exists in backend directory
- Check file size (max 5MB)
- Verify file is an image (jpeg, jpg, png, gif)

### JWT token errors
- Clear browser localStorage
- Re-login to get a new token

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support, email support@example.com or open an issue on GitHub.

## 🙏 Acknowledgments

- Built for Nigerian communities
- Inspired by civic engagement initiatives
- Thanks to all contributors

## 🚀 Future Enhancements

- [ ] Email notifications for status updates
- [ ] SMS notifications via Twilio/Termii
- [ ] Google Maps integration for location tracking
- [ ] Real-time updates with Socket.io
- [ ] Analytics dashboard with charts
- [ ] Mobile app (React Native)
- [ ] Multi-language support
- [ ] Complaint voting/rating system
- [ ] Government agency integration
- [ ] Export reports to PDF

---

**Made with ❤️ for Nigeria** 🇳🇬