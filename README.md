# Virtual Art Gallery

A modern virtual art gallery application built with React and Express, featuring real-time chat functionality for each artwork.

## 🎨 Features

- Browse a collection of artworks in a beautiful gallery view
- View detailed information about each artwork
- Real-time chat functionality for each picture using Socket.IO
- Responsive design with modern UI

## 🛠️ Technologies Used

### Frontend (Client)
- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Socket.IO Client** - Real-time communication

### Backend (Server)
- **Express** - Web framework
- **TypeScript** - Type safety
- **Socket.IO** - WebSocket server for real-time chat
- **CORS** - Cross-origin resource sharing
- **Mongoose** - MongoDB ODM (if needed for future database integration)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 18 or higher)
- **npm** (comes with Node.js) or **yarn**

You can check your versions by running:
```bash
node --version
npm --version
```

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/SaharSla/Virtual-exhibition.git
cd Virtual-exhibition
```

### 2. Install Server Dependencies

Navigate to the server directory and install dependencies:

```bash
cd server
npm install
```

### 3. Install Client Dependencies

Open a new terminal, navigate to the client directory and install dependencies:

```bash
cd client
npm install
```

## ▶️ Running the Project

The project consists of two parts that need to run simultaneously: the server and the client.

### Option 1: Run in Separate Terminals (Recommended for Development)

#### Terminal 1 - Start the Server

```bash
cd server
npm run dev
```

The server will start on `http://localhost:3000` (or the port specified in your `.env` file).

#### Terminal 2 - Start the Client

```bash
cd client
npm run dev
```

The client will start on `http://localhost:5173` (Vite's default port).

### Option 2: Using npm scripts (if configured)

If you have a root-level `package.json` with scripts to run both, you can use:

```bash
npm run dev
```

## 🌐 Accessing the Application

Once both servers are running:

- **Client Application**: Open your browser and navigate to `http://localhost:5173`
- **Server API**: The API is available at `http://localhost:3000`
- **Health Check**: Visit `http://localhost:3000/api/health` to verify the server is running

## 📁 Project Structure

```
Virtual-exhibition/
├── client/                 # Frontend React application
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── GalleryPage/    # Gallery view component
│   │   │   └── PicturePage/    # Individual picture view with chat
│   │   ├── api.ts         # API client utilities
│   │   ├── App.tsx        # Main app component with routing
│   │   └── main.tsx       # Application entry point
│   ├── package.json
│   └── vite.config.ts
│
├── server/                 # Backend Express application
│   ├── public/
│   │   └── art/          # Artwork images
│   ├── src/
│   │   ├── routes/       # API routes
│   │   │   └── pictures.ts
│   │   ├── models/       # Data models
│   │   │   └── Item.ts
│   │   └── index.ts      # Server entry point
│   ├── package.json
│   └── tsconfig.json
│
└── README.md
```

## 🔧 Configuration

### Environment Variables

#### Server
Create a `.env` file in the `server/` directory (optional):

```env
PORT=3000
```

If not specified, the server defaults to port 3000.

#### Client
Create a `.env` file in the `client/` directory (optional):

```env
VITE_API_URL=http://localhost:3000
```

If not specified, the client defaults to `http://localhost:3000`.

## 📜 Available Scripts

### Server Scripts

- `npm run dev` - Start the development server with hot reload (using `tsx watch`)
- `npm start` - Start the production server (requires build first)

### Client Scripts

- `npm run dev` - Start the Vite development server
- `npm run build` - Build the application for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality

## 🐛 Troubleshooting

### Port Already in Use

If you encounter a "port already in use" error:

1. **For the server**: Change the `PORT` in your `.env` file or kill the process using port 3000
2. **For the client**: Vite will automatically try the next available port (5174, 5175, etc.)

### CORS Issues

If you see CORS errors, ensure:
- The server is running and accessible
- The `VITE_API_URL` in the client matches the server URL
- The server's CORS configuration includes your client's origin

### Socket.IO Connection Issues

- Ensure both server and client are running
- Check that the Socket.IO server URL matches in your client configuration
- Verify that no firewall is blocking WebSocket connections

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available for educational purposes.

## 👤 Author

**Sahar Slavkin**

- GitHub: [@SaharSla](https://github.com/SaharSla)

---

Happy coding! 🎨✨

