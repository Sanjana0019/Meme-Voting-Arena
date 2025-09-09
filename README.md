
# Meme Voting Arena 
![Meme Arena Overview](./screenshots/homePage.png)

---
This is a full-stack web application for uploading, viewing, and voting on memes. Users can register, upload memes, vote on others' memes, and compete for the top spots on the leaderboard.

![login page](./screenshots/login.png)

---
## Features

- User authentication (register, login, profile)
- Meme upload with image URL and caption
- Upvote and downvote functionality
- Leaderboard of top-rated memes
- User profiles with uploaded memes and stats
- Responsive design for mobile and desktop

![upload Meme](./screenshots/upload_meme.png)

---

## Tech Stack

- **Front End**
 React with TypeScript, React Router for navigation, Axios for API requests, CSS for styling

- **Back End**:
 Node.js with Express, MongoDB with Mongoose, JWT for authentication, bcryptjs for password hashing

![Profile](./screenshots/profile.png)

---

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)

### Frontend Setup

Run `npm i` to install the dependencies.

Run `npm run dev` to start the development server.

Create a `.env` file with the following variables:
```
VITE_API_URL=http://localhost:3000/api
```

### Backend Setup

1. Navigate to the server directory:
   ```
   cd server
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file with the following variables:
   ```
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   PORT=5000
   ```

4. Start the server:
   - Development mode: `npm run dev`
   - Production mode: `npm start`
   - Test API endpoints: `npm test`
  ---

  Made with ❤️ by Sanjana Patil