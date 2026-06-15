# Notes Archive — Frontend

React + Vite frontend for the Learnings.com notes archive. Pairs with the Spring Boot backend.

## Stack
- React 18 + Vite
- React Router v6
- Axios (with JWT interceptor + 401/403 logout)
- Tailwind CSS with a custom "manuscript" theme

## Run
```bash
npm install
npm run dev
```
Open http://localhost:5173.

Make sure the backend is running on `http://localhost:8080`. If it's somewhere else:
```bash
echo "VITE_API_BASE_URL=https://your-backend.example.com" > .env.local
npm run dev
```

## What's wired up

| Route | Who | What |
|---|---|---|
| `/login` | public | Two-step OTP flow. In dev mode the backend returns the OTP in the response, which the UI auto-fills. |
| `/register` | public | Name + email + 10-digit phone. After success, redirects to `/login`. |
| `/` | authenticated | Category grid (six volumes). |
| `/categories/:id` | authenticated | All entries in that category, with images. |
| `/notes/new` | admin only | Create entry: category dropdown, question, notes, image upload (multiple). |

The nav bar adapts to auth state. Admins see a "Write" link and a delete button next to each entry. Regular users see a clean reading interface only.

## Try it end-to-end

1. Start the backend (`mvn spring-boot:run -Dspring-boot.run.profiles=h2` from the backend project).
2. Start the frontend (`npm run dev`).
3. Sign in at http://localhost:5173/login with **`admin@learnings.com`** — the OTP will be shown right on the page in dev mode.
4. Click **Write** in the nav, fill in a question + notes + an image, publish.
5. Sign out, register a regular user, sign in as them, and read what the admin wrote.

## Aesthetic notes

The design treats the app like a quiet study journal:
- **Newsreader** (serif) for everything readable; italics used for warmth, not decoration.
- **JetBrains Mono** for metadata — labels, dates, "Fig. 1", "Vol. 03" — like marginalia.
- Warm cream background (`#FAF7F2`) with a barely-there dot grid for paper texture.
- Deep ink for type, deep rust for accents.
- Buttons have a small offset-shadow hover that feels printed, not animated.

## File layout
```
src/
├── main.jsx                  Entry + providers
├── App.jsx                   Router
├── index.css                 Tailwind + component classes (.btn-primary, .field, etc.)
├── api/
│   └── client.js             Axios instance + error helper + image URL builder
├── auth/
│   ├── AuthContext.jsx       Token + user in localStorage
│   └── RouteGuards.jsx       <ProtectedRoute>, <AdminRoute>
├── components/
│   └── Layout.jsx            Header / nav / footer
└── pages/
    ├── LoginPage.jsx
    ├── RegisterPage.jsx
    ├── HomePage.jsx
    ├── CategoryNotesPage.jsx
    └── NewNotePage.jsx
```

## Production build
```bash
npm run build
npm run preview   # serves the build locally
```
The build emits to `dist/`. Serve it with any static host (nginx, Cloudflare Pages, Netlify, Vercel). Remember to set `VITE_API_BASE_URL` at build time if the backend lives elsewhere.
