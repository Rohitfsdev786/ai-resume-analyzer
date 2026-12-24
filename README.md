AI Resume Analyzer

A full stack web app that reviews a PDF resume with Google Gemini and returns a score, skill analysis and improvement suggestions for a target job role.

Features
PDF resume upload (up to 2 MB)
AI score out of 100 for the chosen role
Identified skills, key strengths, missing skills and suggestions
Analysis history with delete options, separated per browser
Automatic fallback to another Gemini model when one is busy
Tech Stack
Frontend: React, Vite, React Router, Axios, CSS
Backend: Node.js, Express, Multer, pdf-parse
Database: MongoDB with Mongoose
AI: Google Gemini API
How It Works

PDF upload → text extraction → Gemini analysis (JSON) → saved in MongoDB → report shown in React

Getting Started
Requirements
Node.js 22 or newer
MongoDB (local or MongoDB Atlas)
A Gemini API key
Backend
bash
cd server
npm install
cp .env.example .env    # Windows: copy .env.example .env

Add your MONGO_URI and GEMINI_API_KEY to .env, then run:

bash
npm run dev
Frontend
bash
cd client
npm install
npm run dev
open  Open http://localhost:5173
Open https://ai-resume-analyzer-jade-eta.vercel.app

Limitations

There is no login system yet. History is linked to an ID stored in the browser.

Author

Rohit Kumar: GitHub · LinkedIn