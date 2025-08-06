const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Hello, World! Welcome to my Express app!' });
});

// Another route example
app.get('/api/users', (req, res) => {
  res.json([
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
  ]);
});

// Route with parameters
app.get('/api/users/:id', (req, res) => {
  const userId = req.params.id;
  res.json({ 
    id: userId, 
    name: `User ${userId}`, 
    message: `You requested user with ID: ${userId}` 
  });
});

// POST route example
app.post('/api/users', (req, res) => {
  const { name, email } = req.body;
  res.status(201).json({
    id: Date.now(), // Simple ID generation
    name,
    email,
    message: 'User created successfully'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
