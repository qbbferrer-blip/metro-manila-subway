# Metro Manila Subway Website

A responsive website for the Metro Manila Subway with booking and ticketing features.

## Features
- Responsive design using Bootstrap
- Booking system for subway rides
- Ticketing system for purchasing passes
- Simple backend with Node.js/Express
- Data stored in JSON files

## Setup Instructions

1. **Install Dependencies**:
   - Navigate to the `backend` folder: `cd backend`
   - Install Node.js dependencies: `npm install`

2. **Start the Backend Server**:
   - From the `backend` folder: `npm start`
   - The server will run on `http://localhost:3000`

3. **Open the Frontend**:
   - Open `frontend/index.html` in your web browser
   - The website should load and connect to the backend

## Project Structure
- `backend/`: Contains the Node.js server and API
  - `server.js`: Main server file
  - `package.json`: Dependencies
  - `data/`: JSON files for data storage
- `frontend/`: Contains the HTML, CSS, and JavaScript files
  - `index.html`: Main webpage
  - `css/styles.css`: Custom styles
  - `js/script.js`: Frontend logic

## API Endpoints
- `GET /api/bookings`: Retrieve all bookings
- `POST /api/bookings`: Create a new booking
- `GET /api/tickets`: Retrieve all tickets
- `POST /api/tickets`: Create a new ticket

## Technologies Used
- Frontend: HTML, CSS, Bootstrap, JavaScript
- Backend: Node.js, Express
- Data Storage: JSON files
