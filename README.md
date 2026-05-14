# AWS Cloud Practitioner Study Game

A professional, gamified web application designed to help students prepare for the AWS Certified Cloud Practitioner (CLF-C02) exam.

## Features

- **Gamified Learning**: 5 progressive levels covering core AWS domains.
- **Real-time Feedback**: Instant explanations for every answer.
- **Progress Tracking**: Automatic score, level, and accuracy tracking.
- **Leaderboard**: Compete with other students globally.
- **Badge System**: Earn achievements as you master new concepts.
- **Modern UI**: AWS-inspired design with dark mode support and smooth animations.

## Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, Framer Motion, Lucide Icons.
- **Backend**: Node.js, Express.
- **Database**: MongoDB.
- **Authentication**: JWT (JSON Web Tokens).

## Setup Instructions

### Prerequisites

- Node.js installed.
- MongoDB installed and running locally.

### 1. Clone and Install Dependencies

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Environment Variables

Create a `.env` file in the `server` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/aws-study-game
JWT_SECRET=your_secret_key
```

### 3. Seed the Database

Populate the database with the initial set of 30+ AWS questions:

```bash
cd server
npm run seed
```

### 4. Run the Application

Start both the backend and frontend:

```bash
# In the server directory
npm run dev

# In the client directory (new terminal)
npm run dev
```

The application will be available at `http://localhost:3000`.

## Admin Features

To promote a user to Admin, manually update the `isAdmin` field in MongoDB to `true`. Admins can manage the question bank via the (upcoming) Admin panel.
