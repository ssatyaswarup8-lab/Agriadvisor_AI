# AgriAdvisor AI

AI-powered crop recommendation and rotation planning platform. A data-driven agricultural
decision-support system combining structured farm data, weather intelligence, explainable
crop scoring, historical performance, AI reasoning, and long-term crop rotation planning.

## Architecture

MongoDB + Open-Meteo provide evidence → Recommendation Engine computes explainable
suitability scores → Gemini AI provides reasoning, explanation, risk analysis, rotation
planning, and natural-language advice.

## Tech Stack

- **Frontend:** React, Tailwind CSS, Leaflet, Recharts
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **AI:** Google Gemini API
- **Weather:** Open-Meteo (no API key required)

## Features

- JWT authentication
- Farm & soil management
- Weather integration (current, forecast, historical)
- Crop knowledge base (8+ seeded crops)
- Explainable recommendation engine (6 weighted factors)
- Gemini AI explanation, risk analysis & farmer Q&A chat (multi-turn, persisted)
- Crop rotation planning
- "What-If" simulator
- Regional-language support (10 languages)
- Weather/risk alerts
- Deep analytics with charts (yield trend, season distribution, score trend, issue frequency)
- PDF report generation & email delivery
- CSV data export
- Response caching (weather + crop DB)
- Automated backend (Jest) & frontend (Vitest) test suites

## Local Setup

### Backend
\`\`\`bash
cd backend
npm install
cp .env.example .env   # fill in MONGO_URI, JWT_SECRET, GEMINI_API_KEY, EMAIL_USER/PASS
npm run dev
\`\`\`

### Frontend
\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`

### Seed the crop knowledge base (once, with a valid auth token)
\`\`\`
POST http://localhost:5000/api/crops/seed
\`\`\`

## Testing

\`\`\`bash
cd backend && npm test
cd frontend && npm test
\`\`\`

## Deployment

See deployment checklist below — backend to Render/Railway, frontend to Vercel/Netlify.

1. Set all env vars from `.env.example` on your backend host.
2. Whitelist your host's IP in MongoDB Atlas network access.
3. Set `VITE_API_URL` on your frontend host to the deployed backend URL.
4. Seed the crop database once post-deploy.
5. Run `node backend/tests/smokeTest.js` against the deployed URL to verify.

## Project Structure

See `/backend` (models, controllers, routes, services) and `/frontend/src`
(pages, components, context, services) for the full MERN structure.

## License

Hackathon project — for demonstration purposes.