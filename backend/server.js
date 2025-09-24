const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Data files
const bookingsFile = path.join(__dirname, 'data', 'bookings.json');
const ticketsFile = path.join(__dirname, 'data', 'tickets.json');

// Helper function to read JSON data
const readData = (file) => {
  if (!fs.existsSync(file)) {
    fs.writeFileSync(file, '[]');
  }
  return JSON.parse(fs.readFileSync(file, 'utf8'));
};

// Helper function to write JSON data
const writeData = (file, data) => {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
};

// API Endpoints

// Get all bookings
app.get('/api/bookings', (req, res) => {
  const bookings = readData(bookingsFile);
  res.json(bookings);
});

// Create a new booking
app.post('/api/bookings', (req, res) => {
  const bookings = readData(bookingsFile);
  const newBooking = {
    id: Date.now().toString(),
    ...req.body,
    createdAt: new Date().toISOString()
  };
  bookings.push(newBooking);
  writeData(bookingsFile, bookings);
  res.status(201).json(newBooking);
});

// Get all tickets
app.get('/api/tickets', (req, res) => {
  const tickets = readData(ticketsFile);
  res.json(tickets);
});

// Create a new ticket
app.post('/api/tickets', (req, res) => {
  const tickets = readData(ticketsFile);
  const newTicket = {
    id: Date.now().toString(),
    ...req.body,
    createdAt: new Date().toISOString()
  };
  tickets.push(newTicket);
  writeData(ticketsFile, tickets);
  res.status(201).json(newTicket);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
