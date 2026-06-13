# AWS Cloud Practitioner Study Game

A professional, gamified web application designed to help students prepare for the AWS Certified Cloud Practitioner (CLF-C02) exam.

## Features

- **Gamified Learning**: 5 progressive levels covering core AWS domains.
- **Real-time Feedback**: Instant explanations for every answer.
- **Progress Tracking**: Automatic score, level, and accuracy tracking.
- **Leaderboard**: Compete with other students globally.
- **Badge System**: Earn achievements as you master new concepts.
- **Modern UI**: AWS-inspired design with dark mode support and smooth animations.

## How the Game Works

### Registration and Login
Users must create an account by providing a username, email, and password. The system uses secure JWT authentication to track user sessions. All progress (score, accuracy, badges) is uniquely tied to this account.

### Levels and Topics
The curriculum is divided into 5 distinct levels, mapping directly to the AWS Cloud Practitioner domains:
- **Level 1: Cloud Concepts** (Cloud benefits, pricing models, global infrastructure, PaaS vs IaaS)
- **Level 2: Core AWS Services** (EC2, S3, EBS, Auto Scaling, CloudFront, CloudFormation)
- **Level 3: Security and Compliance** (Shared Responsibility, IAM, WAF, Shield, GuardDuty, KMS)
- **Level 4: Networking** (VPC, Subnets, Route Tables, NAT, Internet Gateways, Bastion Hosts)
- **Level 5: Pricing, Architecture, and Monitoring** (Pricing Calculator, Well-Architected Framework, CloudWatch, Multi-AZ)

### Quizzes
Each level contains a dynamic quiz. The app fetches all available questions for that level from the database (there is no hard limit). Users must answer each question within a 30-second time limit. Once an answer is submitted, the game provides immediate visual feedback (correct/incorrect) along with a detailed explanation to reinforce learning.

### Scoring
Points are awarded based on two factors:
- **Correctness**: Selecting the right answer.
- **Speed**: Points are scaled based on how much of the 30-second timer is left when the answer is submitted.
Every correct answer also adds 10 "Experience Points" (EXP) to the user's profile.

### Unlocking Levels
Users start at Level 1. To unlock the next level, a user must achieve at least a **70% accuracy** on their current level's quiz. Once unlocked, users can replay any previously completed level to improve their score.

### Badges
When a user completes a quiz with 70% accuracy or higher, they earn a mastery badge for that specific level (e.g., "Level 1 Master"). Badges are displayed on the user's dashboard.

### Leaderboard
The Global Leaderboard ranks all registered users based on their total cumulative score. It also displays their current level and overall accuracy, allowing students to compete for the top spot.

### Adding New Questions
To add more questions in the future:
1. Open `server/scripts/seed.js` (and `client/src/demo/questions.js` if using Demo Mode).
2. Add a new JSON object to the `questions` array. Ensure it has the following properties: `text`, `options` (array of 4 strings), `correctAnswer`, `explanation`, `category`, `difficulty`, `points` (usually 100), and `level` (1-5).
3. Run the seed script again: `node server/scripts/seed.js` to update the database.

## Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, Framer Motion, Lucide Icons.
- **Backend**: Node.js, Express.
- **Database**: MongoDB.
- **Authentication**: JWT (JSON Web Tokens).

## Setup Instructions (Full Backend)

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

Populate the database with the AWS questions:

```bash
node server/scripts/seed.js
```
*Note: This command clears existing questions and reseeds the database.*

### 4. Run the Application

Start both the backend and frontend:

```bash
# In the server directory
npm run dev

# In the client directory (new terminal)
npm run dev
```

The application will be available at `http://localhost:3000`.

## GitHub Pages Deployment (Demo Mode)

Since GitHub Pages only hosts static files, the app includes a **Demo Mode** that runs entirely on the frontend using `localStorage` to simulate the database and user authentication.

### 1. Setup Demo Environment
In the `client` directory, copy `.env.example` to `.env` and ensure demo mode is enabled:
```env
VITE_DEMO_MODE=true
```

### 2. Configure GitHub Pages
Ensure the `homepage` property in `client/package.json` is set to your GitHub Pages URL (e.g., `https://<USERNAME>.github.io/AWSCloudPractitionerStudyGame`). 

### 3. Deploy
Run the following commands from the `client` directory:
```bash
npm install
npm run deploy
```
This will build the Vite app and push the `dist` folder to the `gh-pages` branch.
