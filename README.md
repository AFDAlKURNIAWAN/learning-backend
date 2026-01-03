# Belajar Backend

A full-stack web application with Express.js backend and React + Vite frontend.

## 📁 Project Structure

```
belajar-backend/
├── backend/          # Express.js backend API
│   ├── index.js      # Main server file
│   ├── package.json  # Backend dependencies
│   └── .env          # Environment variables (gitignored)
├── frontend/         # React + Vite frontend
│   ├── src/          # React source code
│   ├── public/       # Static assets
│   ├── index.html    # Entry HTML
│   └── package.json  # Frontend dependencies
└── README.md         # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd belajar-backend
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Configure environment variables**
   ```bash
   # Backend
   cd ../backend
   cp .env.example .env  # Create .env file with your configuration
   
   # Frontend (if needed)
   cd ../frontend
   cp .env.example .env
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   cd backend
   npm run dev
   ```
   Server runs on http://localhost:3000 (or your configured port)

2. **Start the frontend development server**
   ```bash
   cd frontend
   npm run dev
   ```
   Frontend runs on http://localhost:5173 (default Vite port)

## 🛠️ Tech Stack

### Backend
- **Express.js** - Web framework for Node.js
- **MongoDB/Mongoose** - Database and ODM
- **Supabase** - Backend-as-a-Service
- **CORS** - Cross-Origin Resource Sharing
- **Dotenv** - Environment variable management

### Frontend
- **React** - UI library
- **Vite** - Build tool and dev server
- **Axios** - HTTP client

## 📝 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| ... | ... | Add your endpoints here |

## 🔧 Configuration

Create a `.env` file in the `backend/` directory:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
CORS_ORIGIN=http://localhost:5173
```

## 📦 Scripts

### Backend
- `npm run dev` - Start development server with nodemon

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

