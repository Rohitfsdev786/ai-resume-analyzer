# AI Resume Analyzer

PDF resume upload karo, Gemini AI se score, skills aur suggestions pao.
Stack: React, Vite, React Router, Axios, Node.js, Express, MongoDB, Mongoose, Multer, pdf-parse, Gemini API.

## Chahiye
- Node.js 22 ya naya
- MongoDB (local ya MongoDB Atlas)
- Gemini API key: https://aistudio.google.com/apikey

## Run
Terminal 1:

    cd server
    npm install
    cp .env.example .env     # Windows: copy .env.example .env
    npm run dev

`.env` me apni key aur MongoDB URI daalo, phir server dobara start karo.

Terminal 2:

    cd client
    npm install
    npm run dev

Browser: http://localhost:5173

## Flow
PDF -> Multer -> pdf-parse -> Gemini (JSON) -> MongoDB -> React

## Note
History sabhi users ki ek hi hai (login nahi hai). Online deploy karne se pehle login add karo.
