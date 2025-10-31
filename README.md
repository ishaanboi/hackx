Digital Health Assistant

A voice and chat-based AI assistant built for the MUJHACKX 2.0 hackathon. This project provides a simple, secure interface for users to ask health questions, understand mock medical reports, and schedule appointments.

📖 Table of Contents

About The Project

Core Features

Technology Stack

Getting Started

Prerequisites

Installation

Usage Flow

API Endpoints

Future Work

Team

📍 About The Project

Navigating healthcare information can be overwhelming. This project aims to simplify it by providing an accessible, AI-powered assistant. Users can ask general health questions, upload mock (non-real) health reports to understand complex medical terms, and even schedule follow-up appointments, all within a single chat interface.

This MVP demonstrates a secure and user-friendly approach to digital health, leveraging the power of modern LLMs (like Gemini or Perplexity) to provide clear and helpful information.

✨ Core Features

AI Chatbot: Integrates with Google Gemini / Perplexity to provide conversational answers to health-related questions.

Health Report Analyzer: Users can upload a mock PDF or text report. The chatbot can then explain medical terms found within that report.

Appointment Scheduling: A simple in-chat flow allows users to select a date and time for an appointment, which is then saved to a secure backend.

User Authentication: Basic user login and registration to protect user data and appointment history.

Secure Data Storage: Uses a simple MONGODB database to securely store user info, appointments, and report data.

💻 Technology Stack
Frontend: React / HTML+JS

Backend: Node.js (Express) / MongoDB

Database: MongoDB

LLM API: Perplexity

Security:

bcrypt for password hashing

JWT (JSON Web Tokens) for session management

Environment Variables (.env) for API keys

🚀 Getting Started

To get a local copy up and running, follow these simple steps.

Prerequisites

You will need the following tools installed on your machine:

Node.js (which includes npm)

Python (if using the Flask backend)

An API Key from Google AI Studio (Gemini) or Perplexity AI.

Installation

Clone the repo

Backend Setup (Example for Node.js)

cd backend
npm install


(If using Python, cd backend and pip install -r requirements.txt)

Frontend Setup (Example for React)

cd frontend
npm install


Set up Environment Variables

Create a .env file in your backend directory. Copy the contents of .env.example (if present) or add the following:

# API Key
GEMINI_API_KEY=YOUR_API_KEY_HERE

# Database (Example for Firebase)
FIREBASE_CONFIG_SDK=YOUR_FIREBASE_SDK_CONFIG_JSON

# Auth
JWT_SECRET=YOUR_SUPER_SECRET_KEY


Run the App

Run the backend server (from the backend folder):

npm run dev


Run the frontend client (from the frontend folder):

npm start


Your app should now be running locally, typically at http://localhost:3000.

🏃 Usage Flow

Register or Log In: A user first creates an account or logs in.

Upload Report (Optional): The user can upload a mock blood_test.pdf or .txt file.

Ask Questions:

General: "What are the symptoms of dehydration?"

Report-Specific: "What does 'WBC' mean in my report?"

Book Appointment:

User: "Book a follow-up appointment for next Monday."

Bot: Guides the user to select an available time and confirms the booking.

View Data: The user's appointments and uploaded documents are securely tied to their account.

🔌 API Endpoints

The backend exposes the following API endpoints for the frontend to consume:

POST /api/auth/register: Register a new user.

POST /api/auth/login: Log in an existing user and receive a JWT.

POST /api/chat: (Protected) Send a user message to the chatbot API.

POST /api/report-upload: (Protected) Upload a mock health report.

POST /api/book: (Protected) Create a new appointment.

GET /api/appointments: (Protected) Get all appointments for the logged-in user.

💡 Future Work

Given more time, we would love to implement:

Voice-to-Text & Text-to-Speech: To make the assistant hands-free and more accessible.

Calendar Integration: Connect to Google Calendar or Outlook to schedule appointments directly.

RAG Implementation: Use Retrieval-Augmented Generation to more deeply "read" and understand the uploaded reports for more accurate, context-aware answers.

User Dashboard: A dedicated page for users to view their upcoming appointments and past report summaries.

👥 Team

Khushii Bhatia

Harshda Chhabra

Ishaan Pant

Varun Chaurasia

This project was built for the MUJHackX
