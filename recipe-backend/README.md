
# Recipe Recommendation & Meal Planner — Backend

Express + MongoDB backend with JWT auth, Recipe CRUD, Pantry list, and AI-powered recipe suggestions.

## Features
- User registration & login (hashed passwords, JWT)
- Recipe CRUD for authenticated users
- Pantry (ingredients list) per user
- AI recipe suggestions using OpenAI (or Gemini) — with graceful fallback if no key
- Dockerized setup (MongoDB + Backend)

## Tech
- Node.js, Express, Mongoose
- JWT, bcryptjs
- Axios (AI API calls)
- Docker & Docker Compose

---

## Quick Start (Local - without Docker)

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create `.env` from template:**
   ```bash
   cp .env.example .env
   # Update values as needed; for local dev set MONGO_URI=mongodb://localhost:27017/recipeDB
   ```

3. **Run MongoDB** (if you have it locally), then start the server:
   ```bash
   npm run dev
   # Server at http://localhost:5000
   ```

---

## Docker Compose (Recommended)

1. **Create `.env` from template:**
   ```bash
   cp .env.example .env
   ```

2. **Start services:**
   ```bash
   docker compose up --build
   # Backend http://localhost:5000
   ```

---

## API Overview

### Auth
- `POST /api/auth/register` — { email, password }
- `POST /api/auth/login` — { email, password } → { token }

Use `Authorization: Bearer <token>` for protected routes.

### Recipes (protected)
- `POST /api/recipes` — create
- `GET /api/recipes` — list my recipes
- `PUT /api/recipes/:id` — update my recipe
- `DELETE /api/recipes/:id` — delete my recipe

**Recipe body example:**
```json
{
  "title": "Vegetable Pulao",
  "description": "Tasty one-pot rice.",
  "ingredients": ["rice", "peas", "carrot", "onion", "spices"],
  "prepTime": "15 min",
  "cookTime": "25 min",
  "servings": 2
}
```

### Pantry (protected)
- `GET /api/pantry` — get items
- `PUT /api/pantry` — set items (array of strings)
```json
{ "items": ["rice", "onion", "tomato", "potato"] }
```

### AI Suggestions (protected)
- `GET /api/ai/suggest` — returns `{ suggestions: [{title, steps[]}, ...] }`

> If AI keys are not provided, a **built-in fallback** returns 2 generic, but useful recipes.

---

## AI Setup

Choose provider via `.env`:

**OpenAI**
```
AI_PROVIDER=openai
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-3.5-turbo
# (optional) OPENAI_BASE_URL=https://api.openai.com/v1
```

**Gemini**
```
AI_PROVIDER=gemini
GEMINI_API_KEY=...
GEMINI_MODEL=gemini-1.5-flash
```

---

## Security Notes
- Do not commit `.env` or real API keys.
- Use a strong `JWT_SECRET`.
- Rate limit & validation can be added for production.

---

## License
MIT
