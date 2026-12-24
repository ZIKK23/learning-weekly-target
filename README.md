# Learning Weekly Target

> **Capstone Project** - A weekly learning target management application with progress tracking and streak gamification system.

## 📋 About the Project

Learning Weekly Target is a web application designed to help students effectively manage their weekly learning targets. The application provides a detailed progress tracking system, from classes, modules, to submodules, equipped with streak gamification features to increase learning motivation.

**Note**: This is a capstone project developed as part of a learning program.

---

## ✨ Key Features

### 🎯 Target Management

- **Weekly Targets**: Set module targets to complete each week
- **Progress Tracking**: Monitor learning progress in real-time from class level to submodule
- **Task Completion**: Mark submodules as complete with automatic tracking system

### 🔥 Gamification System

- **Streak System**: Earn a streak (fire 🔥) for each day in a row that you complete a full module
- **Leaderboard**: Healthy competition by viewing rankings based on learning consistency
- **Achievement Tracking**: Track achievements and learning progress

### 📅 Scheduling

- **Schedule Management**: Arrange daily study schedules
- **Daily Planning**: Plan learning activities for time optimization

### 🔐 Authentication & Security

- **User Authentication**: Email login with JWT. There is no password or registration form yet
- **Protected Routes**: Controlled access for each user

---

## 🛠️ Tech Stack

### Frontend

- **Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + Custom CSS
- **Routing**: React Router DOM

### Backend

- **Runtime**: Node.js
- **Framework**: Express.js
- **Authentication**: JWT (JSON Web Token)
- **API**: RESTful API architecture

### Database

- **DBMS**: PostgreSQL, hosted on Supabase
- **Driver**: `pg` with raw SQL

---

## 🏗️ Application Architecture

```
learning-weekly-target/
├── backend/                 # Server-side application
│   ├── supabase_schema.sql # Database schema & seed data
│   ├── server.js           # Express server setup
│   ├── src/
│   │   ├── routes/         # API routes
│   │   ├── controllers/    # Route handlers and SQL queries
│   │   ├── middlewares/    # Auth & validation middleware
│   │   ├── cron/           # Reminder and weekly feedback jobs
│   │   ├── helpers/        # Tokens, week dates, email builders
│   │   └── config/         # Database and email connections
│   └── .env                # Environment variables (not in git)
│
├── src/                    # Frontend application
│   ├── components/         # Reusable React components
│   ├── pages/             # Page components
│   ├── assets/            # Images, icons, etc.
│   ├── api.js             # API client
│   └── main.jsx           # Entry point and routes
│
├── public/                # Static assets
└── index.html             # HTML entry point
```

---

## 📦 Prerequisites

Make sure your system has the following installed:

- **Node.js** (v20.19 or higher)
- **npm** or **yarn**
- **Supabase** project (PostgreSQL)
- **Git** (for cloning repository)

---

## 🚀 Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone <repository-url>
cd learning-weekly-target
```

### 2️⃣ Setup Database

1. Create a new project on [Supabase](https://supabase.com)
2. Open the **SQL Editor** and run the contents of `backend/supabase_schema.sql` once
3. Verify that all tables have been created successfully
4. Copy the **Session pooler** connection string for `DATABASE_URL` in the next step

### 3️⃣ Setup Backend

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Configure environment variables
# Copy the template, then fill in your own values
cp .env.example .env

# Run server
npm start
```

Server will run at **http://localhost:3000**

### 4️⃣ Setup Frontend

Open a new terminal (don't close the backend terminal):

```bash
# Return to root directory
cd ..

# Install dependencies
npm install

# Run development server
npm run dev
```

Application will run at **http://localhost:5173**

---

## 📖 Usage Guide

### Getting Started

1. **Add a user**: `supabase_schema.sql` adds sample users. To add your own, insert a row in the `users` table
2. **Login**: Log in with the email of a user in that table

### Setting Learning Targets

1. **Set Weekly Target**:
   - Open the Weekly Targets page
   - Select modules you want to complete this week
   - Save your targets

### Learning Process

1. **Access Dashboard**: View an overview of your learning progress
2. **Select Class**: Choose the class you want to study
3. **Start Learning**:
   - Open modules and submodules
   - Read the provided materials
   - Click "Next" button after finishing reading

### Progress Tracking

1. **Check Streak**:
   - Streak will increase automatically after completing a full module, at most once per day
   - View your streak on the dashboard
2. **Leaderboard**:
   - Compare progress with other users
   - Motivation to study consistently

### Schedule Management

1. **Manage Schedule**:
   - Set daily study schedules
   - Plan optimal learning activities

---

## 🔧 Environment Variables

Copy `backend/.env.example` to `backend/.env` and fill in your own values:

```env
DATABASE_URL=your_supabase_session_pooler_url
PORT=3000
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=your_token_lifetime
MAIL_HOST=your_smtp_host
MAIL_PORT=your_smtp_port
MAIL_USER=your_smtp_user
MAIL_PASS=your_smtp_password
FROM_EMAIL=your_sender_address
```

---

## 🎯 Key Features Explained

### Streak System

The streak system is designed to encourage learning consistency:

- ✅ Complete a full module → Streak +1, at most once per day
- 📅 Miss a day → the next completed module starts the streak at 1 again
- 🔥 Maintain daily/weekly streaks for higher ranking
- 🏆 Appear on leaderboard based on total streaks

### Progress Tracking

Progress tracking hierarchy:

```
Class → Module → Submodule
```

- Each submodule can be marked as complete
- Progress is calculated in real-time
- Visual indicator for progress at each level

---

## 🤝 Contributing

This project is developed as a capstone project. For questions or suggestions, please contact through this repository.

**Contact**: [zikrihilmi15@gmail.com](mailto:zikrihilmi15@gmail.com)

---

## 📄 License

This project is created for learning purposes and capstone project evaluation.

---

## 🙏 Acknowledgments

Thank you to everyone who has supported the development of this project, including mentors, reviewers, and resources used in the learning process.
