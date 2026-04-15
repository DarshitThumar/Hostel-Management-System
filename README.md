# Hostel Management System

A full-stack web application for managing hostel operations, including student registration, room allocation, assignments, analytics, and administrative tasks.

## ✨ Features

### Backend
- **Authentication & Authorization**: JWT-based auth for admins and students
- **Student Management**: CRUD operations for students
- **Room Management**: Room allocation and tracking
- **Assignment Management**: Track student assignments/fees
- **Analytics Dashboard**: Occupancy, revenue, and usage analytics
- **Admin Panel**: Full administrative controls
- **API Documentation**: Interactive Swagger UI

### Frontend
- **Responsive Dashboard**: Overview of key metrics
- **Student & Room Management**: Full CRUD interfaces
- **Fees & Assignments**: Payment and assignment tracking
- **Settings**: User preferences and theme switching
- **Protected Routes**: Role-based access control
- **Modern UI**: Tailwind CSS with dark/light theme support

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Backend** | Node.js, Express.js, MongoDB (Mongoose) |
| **Frontend** | React, Vite, Tailwind CSS |
| **Auth** | JWT, bcrypt |
| **Validation** | express-validator |
| **Security** | Helmet, CORS, Rate Limiting |
| **API Docs** | Swagger |
| **Other** | dotenv, compression, morgan |

## 📋 Prerequisites

- Node.js (v18+)
- MongoDB (local or Atlas)
- npm or yarn

## 🚀 Quick Start

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   NODE_ENV=development
   ```

4. Start the server:
   ```bash
   npm run dev  # Development with nodemon
   # or
   npm start    # Production
   ```

   Server runs on `http://localhost:5000`

5. Access API Docs: `http://localhost:5000/api-docs`

### Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

   App runs on `http://localhost:5173` (Vite default)

## 📖 API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Student/Admin registration | No |
| POST | `/api/auth/login` | Login | No |
| GET/POST | `/api/students` | Manage students | Yes |
| GET/POST | `/api/rooms` | Manage rooms | Yes |
| GET/POST | `/api/assignments` | Assignment tracking | Yes |
| GET | `/api/analytics` | Dashboard analytics | Yes |
| GET/POST | `/api/admin` | Admin operations | Yes |

**Full docs**: `/api-docs` (Swagger UI)

## 🖥️ Frontend Pages

- `/` - Dashboard
- `/students` - Student Management
- `/rooms` - Room Allocation
- `/fees` - Fees & Assignments
- `/settings` - Settings
- `/login` / `/register` - Auth

## 🌐 Project Structure

```
New HM/
├── backend/
│   ├── config/          # DB, Swagger config
│   ├── controllers/     # Business logic
│   ├── middleware/      # Auth, validation, error handling
│   ├── models/          # Mongoose schemas (Admin, Hostel, Room, Student)
│   ├── routes/          # API routes
│   ├── validators/      # Request validation
│   ├── app.js           # Express app setup
│   └── server.js        # Server entry
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable UI
│   │   ├── context/     # Auth & Theme
│   │   ├── pages/       # Page components
│   │   ├── services/    # API calls
│   │   └── hooks/       # Custom hooks
│   └── vite.config.js   # Vite config
└── README.md
```

## 🔒 Environment Variables

| Key | Description | Required |
|-----|-------------|----------|
| `MONGODB_URI` | MongoDB connection string | Yes |
| `JWT_SECRET` | JWT signing secret | Yes |
| `PORT` | Server port | No (default: 5000) |
| `NODE_ENV` | Environment (development/production) | No |

## 🧪 Testing

Backend includes validation middleware. Frontend uses React hooks for state/data fetching.

## 🚧 TODO

See [TODO.md](TODO.md) for planned features.

## 🤝 Contributing

1. Fork the repo
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under ISC License - see [LICENSE](LICENSE) (add if needed).

## 🙌 Acknowledgments

Built with ❤️ using modern web technologies.
