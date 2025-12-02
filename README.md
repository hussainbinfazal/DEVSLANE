# Devslane Project

A full-stack web application with Node.js backend and frontend components.

## Project Structure

```
├── backend/           # Node.js Express server
│   ├── config/        # Database configuration
│   ├── controller/    # Route controllers
│   ├── model/         # Database models
│   ├── routes/        # API routes
│   └── server.js      # Main server file
├── frontend/          # Frontend application
└── test.js           # Test files
```

## Backend

### Tech Stack
- **Node.js** with ES6 modules
- **Express.js** - Web framework
- **MongoDB** with Mongoose ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

### API Endpoints
- `GET /` - Health check
- `GET /api/devs/devs-lane` - Sample endpoint

### Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with:
```
PORT=3001
MONGODB_URI=your_mongodb_connection_string
FRONTEND_URL=your_frontend_url
JWT_SECRET=your_jwt_secret
```

4. Start the server:
```bash
npm start
```

## Frontend

Frontend application (structure to be implemented).

## Getting Started

1. Clone the repository
2. Set up backend following the backend setup instructions
3. Configure environment variables
4. Run the application

## Environment Variables

Required environment variables:
- `PORT` - Server port (default: 3001)
- `MONGODB_URI` - MongoDB connection string
- `FRONTEND_URL` - Frontend application URL
- `JWT_SECRET` - JWT signing secret

## License

ISC