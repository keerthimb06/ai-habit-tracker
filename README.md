# AI Habit Tracker

A full-stack habit management application built using the MERN stack,
integrated with Google Gemini AI to help users build consistent habits,
track progress, and receive personalized recommendations.

## Live Deployment

- [Live Application](https://ai-habit-tracker-frontend-94g9.onrender.com)
- [Backend Health Check](https://ai-habit-tracker-ma3f.onrender.com/api/health)

The frontend and backend are hosted on Render,
with MongoDB Atlas for data storage and Google Gemini
for AI-powered recommendations.

The free-tier backend may experience cold starts
after periods of inactivity.

## 1. Problem Statement

Many individuals struggle to maintain daily habits due to a lack of
structured tracking, consistency, and meaningful feedback.

AI Habit Tracker addresses this problem by providing a centralized
platform for habit management, progress visualization, and personalized
AI-generated insights.

## 2. Features

### User Authentication
- User registration and login
- Password hashing using bcryptjs
- JWT-based authentication
- Protected API endpoints
- User-specific data management

### Habit Management
- Create, view, update, and delete habits
- Archive and reorder habits
- Organize habits by category
- Configure daily or weekly targets
- Mark and unmark habit completion

### Progress Tracking
- Daily completion tracking
- Current and longest streak calculations
- 90-day activity heatmap
- Habit completion statistics
- Historical progress analysis

### AI-Powered Features
- Personalized weekly reports
- Habit suggestions based on user goals
- Three-day habit recovery plans
- AI chatbot for habit analysis
- Personalized morning motivation

### Demo Data
- Dedicated demo account
- Eight sample habits
- Historical completion records covering 90 days
- Database seeding for demonstration and testing

## 3. Technology Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React.js, JavaScript, Vite, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| AI Integration | Google Gemini AI, @google/genai |
| Date Management | date-fns |
| API Testing | Postman |
| Development | VS Code, Nodemon |
| AI Development Tool | Code0 VS Code Extension |

## 4. Application Architecture

```mermaid
flowchart TD
    A[React Frontend] --> B[Axios API Client]
    B --> C[Express REST API]
    C --> D[JWT Authentication Middleware]
    D --> E[Controllers]
    E --> F[Mongoose Models]
    F --> G[(MongoDB Atlas)]
    E --> H[AI Service]
    H --> I[Google Gemini AI]
```

The frontend communicates with the backend through REST APIs.
Authentication middleware verifies JWT tokens before allowing access
to protected resources.

Controllers handle application logic, while Mongoose models manage
database operations. The AI service processes habit data and generates
personalized insights using Gemini.

## 5. Project Structure

```text
AIHABITTRACKER/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── utils/
│   ├── package.json
│   └── server.js
├── frontend/
│   └── ai-habit-tracker/
│       ├── src/
│       │   ├── api/
│       │   ├── assets/
│       │   ├── components/
│       │   ├── context/
│       │   ├── pages/
│       │   └── utils/
│       ├── public/
│       └── package.json
├── docs/
│   ├── screenshots/
│   ├── code0-evidence/
│   ├── CODE0-USAGE.md
│   └── TESTING.md
├── .gitignore
└── README.md
```

## 6. Setup and Installation

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or MongoDB instance
- Google Gemini API key for AI features
- Git
- VS Code or another code editor

### Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory and configure:

```env
PORT=8000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRES_IN=30d
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.1-flash-lite
CLIENT_URL=http://localhost:5173
```

Use a Gemini model available to your API account.

Start the backend server:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:8000
```

### Frontend Setup

From the project root:

```bash
cd frontend/ai-habit-tracker
npm install
```

Create a `.env` file in the frontend project directory:

```env
VITE_API_URL=http://localhost:8000/api
```

Start the frontend server:

```bash
npm run dev
```

Open the application:

```text
http://localhost:5173
```

The backend and frontend must run in separate terminals.

## 7. Database Seeding

Database seeding is optional and intended for development and testing.

Add a unique demo password to the backend `.env` file:

```env
SEED_PASSWORD=your_demo_password
```

The password must contain at least 12 characters.

From the backend directory, execute:

```bash
node scripts/seed.js
```

Demo account:

- Email: demo@example.test
- Password: The configured SEED_PASSWORD

The script creates sample habits and historical completion logs without
deleting existing user data.

## 8. API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register a user |
| POST | /api/auth/login | Authenticate a user |
| GET | /api/auth/me | Retrieve current user |

### Habit Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/habits | Retrieve habits |
| POST | /api/habits | Create a habit |
| PUT | /api/habits/:id | Update a habit |
| DELETE | /api/habits/:id | Delete a habit |
| PUT | /api/habits/:id/archive | Archive a habit |
| PUT | /api/habits/reorder | Reorder habits |

### Habit Logs and Statistics

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/logs | Mark habit complete |
| DELETE | /api/logs | Unmark habit completion |
| GET | /api/logs/today | Retrieve today's logs |
| GET | /api/logs/range | Retrieve logs by date range |
| GET | /api/logs/heatmap | Retrieve heatmap data |
| GET | /api/logs/stats | Retrieve overall statistics |
| GET | /api/logs/stats/:habitId | Retrieve habit statistics |

### AI Features

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/ai/weekly-report | Generate weekly report |
| POST | /api/ai/suggest-habits | Generate habit suggestions |
| POST | /api/ai/recovery-plan | Generate recovery plan |
| POST | /api/ai/chat | Analyze habit data |
| GET | /api/ai/morning | Generate morning motivation |

Protected endpoints require a valid JWT Bearer token.

## 9. Testing and Debugging

Backend APIs were tested using Postman.

Verified workflows include:

- User registration and authentication
- Habit creation and completion tracking
- Weekly AI report generation
- AI-generated habit suggestions
- Recovery plan generation
- AI chatbot analysis
- Morning motivation
- Frontend-backend connectivity

Detailed test cases and results are available in:

[Testing Documentation](docs/TESTING.md)

## 10. AI Development Experience — Code0

The Code0 VS Code Extension was used to assist with code
review, debugging, input validation improvements, AI service
analysis, and API test case generation.

| Activity | Contribution | Outcome |
|---|---|---|
| Backend controller review | Identified validation and error-handling issues | Validation defect identified |
| Habit reorder improvement | Suggested input and ownership validation | Invalid requests correctly rejected |
| AI service review | Suggested response and error-handling improvements | Three utility test scenarios passed |
| API test generation | Generated structured API test scenarios | Selected scenarios manually verified |

AI-generated recommendations were independently evaluated
before implementation. Postman and Node.js terminal tests
were used to validate the relevant application behavior.

### Supporting Documentation

- [Code0 Development Experience](docs/CODE0-USAGE.md)
- [Testing and Debugging Report](docs/TESTING.md)
- [Code0 Evidence Screenshots](docs/code0-evidence/)

Initial OpenRouter provider restrictions and workspace access
limitations were encountered and documented transparently.
Code0-assisted reviews were subsequently completed.


## 11. Application Screenshots

### Login Page
![Login](docs/screenshots/login.png)

### Main Dashboard
![Dashboard](docs/screenshots/Main%20dashboard.png)

### Create Habit
![Create Habit](docs/screenshots/create%20habit.png)

### Daily Habit Tracking
![Daily Tracking](docs/screenshots/daily.png)

### Weekly Overview
![Weekly Overview](docs/screenshots/weekly%20overview.png)

### Statistics
![Statistics](docs/screenshots/statictics.png)

### AI Weekly Insights
![Weekly Insights](docs/screenshots/weekly%20insights.png)

### AI Personal Chatbot
![AI Chatbot](docs/screenshots/personal%20chatbot.png)

### Personalization
![Personalization](docs/screenshots/personalization.png)

### Light Theme
![Light Theme](docs/screenshots/light%20theam.png)

## 12. Known Limitations

- AI features require an available Gemini API service.
- AI-generated recommendations may vary between requests.
- Weekly reports may not fully account for newly created habits.
- Recovery plans may be generated even if a streak is not broken.
- JWT tokens are currently stored in localStorage.
- Habit reorder operations do not use database transactions,
  so partial updates during database failures remain possible.
- Production-level security hardening and comprehensive
  automated testing remain future improvements.

## 13. Future Improvements

- Automated unit and integration testing
- Improved habit scheduling and streak calculation
- Email and push notification reminders
- Enhanced authentication security
- Production deployment
- Additional dashboard analytics

## 14. Developer

**Keerthi M B**

Computer Science and Engineering