import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Allows frontend to bypass CORS block
app.use(express.json()); // Parses incoming JSON payloads

// 1. API Route for Users (The step from the guide)
app.get('/api/users', (req, res) => {
  const users = [
    { id: 1, name: 'Alice', role: 'Curator', bio: 'Loves dark minimal aesthetics.' },
    { id: 2, name: 'Bob', role: 'Artist', bio: 'Creates neon cityscapes.' },
    { id: 3, name: 'Charlie', role: 'Admin', bio: 'Platform architect.' }
  ];
  
  // Return JSON to the frontend
  res.json(users);
});

// 2. Future expansion: API Route for Wallpapers 
app.get('/api/wallpapers', (req, res) => {
  const mockWallpapers = [
    { id: '1', title: 'Neon Genesis', category: 'featured' },
    { id: '2', title: 'Minimalist Dark', category: 'minimal' }
  ];
  res.json(mockWallpapers);
});

// Health check endpoint
app.get('/', (req, res) => {
  res.send('K3 Wallpapers Backend is running!');
});

// Start the server
app.listen(PORT, () => {
  console.log(`\n================================`);
  console.log(`🚀 BACKEND SERVER IS LIVE`);
  console.log(`📡 URL: http://localhost:${PORT}`);
  console.log(`================================\n`);
});
