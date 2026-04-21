<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:1a1a2e,50:16213e,100:0f3460&height=200&section=header&text=NODE.JS%20Study%20Tracker&fontSize=48&fontColor=00d4ff&fontAlignY=38&desc=Advanced%20Web%20Development%20%7C%20INT222&descAlignY=60&descSize=18&descColor=a0aec0&animation=fadeIn" alt="Node.js Study Tracker Banner" width="100%" />

  <br />
  <br />

  <h1>🚀 NODE.JS Study Tracker</h1>

  <p align="center">
    <strong>A premium, full-stack syllabus and progress tracking application built for mastering Advanced Web Development (INT222).</strong>
  </p>

  <p align="center">
    <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
    <img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite" />
    <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
    <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
    <img src="https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
  </p>
</div>

<hr />

## 📖 Overview

The **NODE.JS Study Tracker** is a comprehensive learning ecosystem designed to provide a seamless, gamified, and highly visual approach to tracking academic and technical progress. Packed with a sophisticated "Deep Space" glass-morphism UI, secure JWT authentication, and interactive progress analytics, this platform is tailored specifically for students preparing for placements and practical exams.

---

## ✨ Key Features

- **🛡️ Secure Authentication:** Robust JWT-based login and signup system with password masking and live password strength metering.
- **📊 Interactive Progress Tracking:** Real-time, animated progress bars and percentage badges based on checked syllabus topics.
- **🎯 Interview Prep & Practicals:** Dedicated grids mapping out exact expected questions, algorithms, and practical checklists with tooltip hints.
- **🎨 Premium UI/UX:** A visually stunning "Deep Space" theme built with CSS variables, featuring floating orbs, dot-grids, and Framer Motion micro-animations.
- **🎉 Gamified Completion:** Integrated `canvas-confetti` fireworks automatically trigger when 100% mastery is achieved.
- **📧 Automated Suggestion Mailer:** A restricted, "Verified Student" contact section that dispatches beautifully formatted HTML emails via Nodemailer to the admin and user upon submission.

---

## 🛠️ Technology Stack

| Architecture | Technologies |
| :--- | :--- |
| **Frontend** | React, Vite, Tailwind CSS, Framer Motion, Canvas Confetti, Axios |
| **Backend** | Node.js, Express.js, JWT, Nodemailer, Bcryptjs |
| **Database** | MongoDB, Mongoose (Atlas / Localized) |
| **Design** | Custom Glass-morphism, Sora & Inter Typography |

---

## 📂 Project Structure

```text
INT222-Study-Tracker/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/       # Reusable UI elements (Navbar, Cards, Toast)
│   │   ├── custom/           # Themed styles & globals
│   │   ├── pages/            # View components (Landing, Dashboard, Auth)
│   │   └── index.css         # Global design token definitions
│   ├── tailwind.config.js    # Utility framework setup
│   └── package.json
│
└── backend/                  # Node.js Express backend API
    ├── models/               # MongoDB Database Schemas (User, Suggestion)
    ├── routes/               # Express endpoints (auth, suggestions)
    ├── middleware/           # Security & JWT interceptors
    ├── utils/                # Helper functions (sendEmail.js)
    ├── server.js             # Main backend server entry point
    └── package.json
```

---

## 🔧 Installation & Setup

### 1. Repository Setup
```bash
# Clone the repository
git clone https://github.com/Aditya-kumar2004/MASTER-NODE.JS.git

# Navigate to the project directory
cd INT222-Study-Tracker
```

### 2. Backend Configuration
```bash
# Navigate to the backend directory
cd backend

# Install dependencies
npm install

# Create a .env file and configure the following variables:
PORT=5000
MONGO_URI=mongodb://localhost:27017/int222tracker
JWT_SECRET=your_super_secret_key_here
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_16_digit_app_password

# Start the development server
npm run dev
```

### 3. Frontend Configuration
```bash
# Open a new terminal and navigate to the frontend directory
cd frontend

# Install dependencies
npm install

# Start the Vite development server
npm run dev
```

---

## 📸 Screenshots
*(Add your beautiful screenshots of the landing page, dashboard, and custom toast emails here!)*

---

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to check the `issues` page.

---

## 📄 License
This project is for educational purposes. 

<div align="center">
  <br />
  <strong>Developed with ❤️ by Aditya Kumar</strong>
</div>
