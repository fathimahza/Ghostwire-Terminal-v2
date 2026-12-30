# 👻 GHOSTWIRE TERMINAL v2 — Full-Stack Overhaul

Game investigasi cyberpunk bertema Sektor 7 dengan arsitektur **full-stack bersih, aman, modular**:

- **Client** (`client/`): React 18 + Vite + TypeScript + Tailwind CSS → deploy **Vercel**
- **Server** (`server/`): Node.js + Express + TypeScript + Socket.IO → deploy **Railway**
- **Database** (`db/`): PostgreSQL serverless **Neon**
- **AI Partner (Alex)**: Backend proxy **Groq** (primary) dengan fallback **OpenRouter** (`openrouter/free`) atau **Mistral** (Free Mode, tanpa kartu kredit) + **SSE streaming**

## Struktur Repositori

```
ghostwire-terminal-v2/
├── client/          # Frontend (Vercel)
├── server/          # Backend API + Socket.IO (Railway)
├── db/              # Skema PostgreSQL (Neon)
├── .gitignore
└── README.md
```

## Environment

### Server (`server/.env`)
```env
PORT=5000
NODE_ENV=production
DATABASE_URL=postgresql://...@ep-xxx.us-east-1.aws.neon.tech/db?sslmode=require
JWT_SECRET=rahasia-minimal-32-karakter
JWT_EXPIRES_IN=7d
CORS_ORIGIN=https://client-app.vercel.app

GROQ_API_KEY=ganti-dengan-api-key-groq
GROQ_API_URL=https://api.groq.com/openai/v1
GROQ_MODEL=llama-3.1-8b-instant

OPENROUTER_API_KEY=
OPENROUTER_API_URL=https://openrouter.ai/api/v1
OPENROUTER_MODEL=openrouter/free

MISTRAL_API_KEY=
MISTRAL_API_URL=https://api.mistral.ai/v1
MISTRAL_MODEL=mistral-tiny
```

### Client (`client/.env.development` / `.env.production`)
```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
VITE_APP_NAME=GhostWire Terminal v2
```

File `.env.example` disediakan di masing-masing folder. **Jangan commit file `.env` asli.**

## Cara Jalankan

### Local Development
```bash
# Server
cd server
npm install
cp .env.example .env   # isi DATABASE_URL, JWT_SECRET, GROQ_API_KEY
npm run dev            # :5000 (ts-node ESM + nodemon)

# Client (terminal lain)
cd client
npm install
cp .env.example .env.development
npm run dev            # :5173, proxy ke :5000
```

### Build Produksi
```bash
cd server && npm install && npm run build   # -> dist/
cd client && npm install && npm run build   # -> dist/
```

### Database
Jalankan `db/schema.sql` di proyek Neon sebelum pertama kali menjalankan server.

## Endpoint Server

- `GET /health` — health check
- `POST /auth/register` — daftar operator (JWT diterbitkan)
- `POST /auth/login` — masuk
- `GET /auth/me` — profil (butuh `Authorization: Bearer <token>`)
- `GET /save` — muat simpanan permainan
- `POST /save` — simpan permainan
- `POST /ai/chat` — SSE streaming chat dengan Alex (Groq → OpenRouter → Mistral)
- Socket.IO — `presence:join` / `presence:users` untuk real-time presence

## Cerita & Game

Seluruh cerita, file virtual, misi, puzzle, easter egg, dan alur game dari `src/gameData.ts` dan `src/App.tsx` asli dipindahkan ke:
- `client/src/data/` (files, missions, puzzles, tools, events, responses, easterEggs)
- `client/src/hooks/useGameState.ts` (alur permainan, command registry berbasis Map di `client/src/lib/commands/`)

## Lisensi

MIT
