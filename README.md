
# CarRentalWeb - Premium Vehicle Rental Platform
<img width="610" height="582" alt="Screenshot (770)" src="https://github.com/user-attachments/assets/6fb59900-c033-4446-94d5-9302abb31243" />


## Overview

CarRentalWeb is a comprehensive MERN stack (MongoDB, Express.js, React.js, Node.js) vehicle rental platform designed to provide a seamless booking experience for customers and efficient management capabilities for car rental businesses. Our platform offers an intuitive interface for browsing, comparing, and booking vehicles of various types, along with comprehensive owner dashboards for fleet and reservation management.

## Features

### For Customers
- **Extensive Vehicle Selection** - Browse our diverse fleet of vehicles ranging from economy cars to luxury models
- **Detailed Vehicle Information** - Access comprehensive specifications, high-quality images, and transparent pricing
- **Seamless Booking Process** - Easy-to-use booking system with real-time availability updates
- **Account Management** - View and manage current and past bookings
- **Responsive Design** - Optimized experience across desktop, tablet, and mobile devices

### For Owners/Administrators
- **Comprehensive Dashboard** - Get insights into bookings, revenue, and fleet utilization
- **Fleet Management** - Add, update, or remove vehicles from your fleet with ease
- **Booking Management** - Process new bookings, handle cancellations, and track vehicle status
- **Customer Management** - Access customer details and booking history

## Technology Stack

### MERN Stack
- **MongoDB**: NoSQL database for flexible data storage
- **Express.js**: Backend web application framework
- **React.js**: Frontend library for building user interfaces
- **Node.js**: JavaScript runtime environment

### Additional Technologies
- **Frontend**:
  - Tailwind CSS for responsive styling
  - React Router for navigation
  - Context API for state management
  
- **Backend**:
  - JWT for authentication and authorization
  - Mongoose ODM for MongoDB interactions
  - Express middleware for request handling

## Getting Started

### Prerequisites
- Node.js (v14.0.0 or higher)
- npm (v6.0.0 or higher)
- MongoDB (v4.0 or higher)

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/carRentWeb.git
cd carRentWeb
```

2. Install dependencies for the client
```bash
cd client
npm install
```

3. Install dependencies for the server
```bash
cd ../server
npm install
```

4. Set up environment variables
   - Create `.env` file in the server directory
   

5. Start the development environment
```bash
# Start the server
cd server
npm run dev

# In a new terminal, start the client
cd client
npm run dev
```

## Deployment

The application can be deployed using various platforms:
- Frontend: Vercel, Netlify, or AWS Amplify
- Backend: Heroku, Railway, or AWS EC2
- Database: MongoDB Atlas or self-hosted MongoDB

## Project Structure

```
carRentWeb/
├── client/               # React frontend
│   ├── public/           # Public assets
│   └── src/              # Source files
│       ├── components/   # Reusable components
│       ├── context/      # Context providers
│       ├── pages/        # Page components
│       ├── api/          # API service functions
│       └── utils/        # Utility functions
├── server/               # Node.js backend
│   ├── controllers/      # Route controllers
│   ├── middleware/       # Custom middleware
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   └── config/           # Configuration files
└── README.md             # Project documentation
```

## Screenshots

<img width="417" height="430" alt="login" src="https://github.com/user-attachments/assets/c8abaae5-79a5-4d94-84b5-eeec188b2512" />
<img width="1232" height="514" alt="mybooking" src="https://github.com/user-attachments/assets/3d5e77e0-2c1a-4905-8915-f5443e26d6ec" />
<img width="1379" height="393" alt="maange" src="https://github.com/user-attachments/assets/4192f79d-8ca8-4827-b039-977cd409a62d" />
<img width="1457" height="568" alt="admin" src="https://github.com/user-attachments/assets/2cc0cf98-fd4d-42f3-8b05-d732c0cfa2b0" />

## API Documentation

The backend provides a RESTful API for the frontend to interact with:

- **Authentication**: `/api/auth` - User registration, login, and token verification
- **Vehicles**: `/api/vehicles` - CRUD operations for vehicle management
- **Bookings**: `/api/bookings` - Create, read, update, and delete bookings
- **Users**: `/api/users` - User profile management

## Contributing

We welcome contributions to improve CarRentalWeb! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contact

Project Link: 

## Acknowledgements

- [MongoDB](https://www.mongodb.com/)
- [Express.js](https://expressjs.com/)
- [React](https://reactjs.org/)
- [Node.js](https://nodejs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Hot Toast](https://react-hot-toast.com/)
