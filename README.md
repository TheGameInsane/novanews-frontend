# NovaNews — Frontend

A modern, dark-themed **React + TypeScript** SPA that serves as an AI-powered news dashboard. Built with Vite, Chakra UI, and a custom glassmorphism design system.

---

## Tech Stack

| Layer            | Technology                                       |
| ---------------- | ------------------------------------------------ |
| **Build Tool**   | Vite 8                                           |
| **Framework**    | React 19                                         |
| **Language**     | TypeScript 5.9                                   |
| **UI Library**   | Chakra UI 3                                      |
| **Routing**      | React Router DOM 7                               |
| **HTTP Client**  | Axios                                            |
| **Icons**        | Lucide React, React Icons (Simple Icons)         |
| **Font**         | Inter (Google Fonts)                             |

---

## Architecture Overview

```
src/
├── main.tsx               ← App entry: React root, providers (Router, Chakra, Auth)
├── App.tsx                ← Route definitions & layout shell
├── index.css              ← Global styles, CSS custom properties, utility classes
│
├── api/                   ← API abstraction layer
│   ├── axios.ts           ← Axios instance (base URL, credentials, JSON headers)
│   ├── authApi.ts         ← Auth endpoints (register, login, logout, getMe, OAuth URLs)
│   ├── newsApi.ts         ← News endpoints (top-headlines, search, summarize)
│   └── libraryApi.ts      ← Library endpoints (get, save, remove, check)
│
├── context/
│   └── AuthContext.tsx     ← Global auth state, user session management
│
├── types/
│   └── index.ts           ← Shared TypeScript interfaces (Article, SavedArticle, User, NewsResponse)
│
├── pages/
│   ├── HomePage.tsx        ← News feed with category filters, search, and pagination
│   ├── AuthPage.tsx        ← Standalone authentication page
│   └── LibraryPage.tsx     ← User's saved articles collection (protected)
│
└── components/
    ├── Navbar.tsx           ← Sticky top nav with logo, nav links, auth menu
    ├── HeroSection.tsx      ← Landing hero banner with animated background
    ├── SearchBar.tsx        ← Debounced search input (500ms)
    ├── CategoryFilter.tsx   ← Horizontal pill-style category selector (7 categories)
    ├── NewsCard.tsx         ← Article card with AI summarize + save + read actions
    ├── SavedArticleCard.tsx ← Library card with toggle summary + delete + read actions
    ├── AuthModal.tsx        ← Login/Register form with OAuth buttons (Google, GitHub)
    └── ProtectedRoute.tsx   ← Auth guard wrapper, redirects to /auth if unauthenticated
```

---

## Pages

### Home Page (`/`)

The primary news browsing experience:

- **Hero Section** — Gradient-animated banner with stats (150+ sources, instant AI, 7 categories).
- **Search Bar** — Debounced search (500ms delay). When a query is set, it switches from top-headlines to NewsAPI's "everything" endpoint.
- **Category Filter** — 7 categories: General, Technology, Science, Business, Health, Sports, Entertainment. Selecting a category resets pagination and refetches.
- **Article Grid** — Responsive 3-column grid (`SimpleGrid`) of `NewsCard` components.
- **Pagination** — "Load More" button appends the next page of results. Tracks `totalResults` to hide the button when all articles are loaded.
- **State Handling** — Distinct loading spinners, error states with retry, and empty states.

### Auth Page (`/auth`)

- Renders the `AuthModal` component centered on a full-viewport canvas with decorative gradient orbs and a subtle grid pattern.
- Auto-redirects to `/` if the user is already authenticated.

### Library Page (`/library`) — Protected

- **Protected Route** — Wrapped in `ProtectedRoute`; unauthenticated users are redirected to `/auth`.
- Fetches all saved articles on mount, sorted newest-first.
- **Client-side Search** — Filters articles by title or source in real-time.
- **Article Management** — Each `SavedArticleCard` supports:
  - Toggling the stored AI summary.
  - Removing the article (backend DELETE + optimistic local removal).
  - Opening the original article in a new tab.

---

## Components

### `Navbar`
- Sticky glassmorphic navigation bar.
- Shows Home link always; Library link only when authenticated.
- Authenticated users see an avatar + dropdown menu (email, logout).
- Unauthenticated users see a gradient "Sign In" CTA.

### `HeroSection`
- Decorative hero with animated grid background and gradient orbs.
- "AI-Powered Intelligence" badge, heading with gradient text, and a stats bar.

### `SearchBar`
- Controlled input with a 500ms debounce via `useRef` + `setTimeout`.
- Clear button appears when a query is present.

### `CategoryFilter`
- Horizontal scrollable list of pill buttons, each with a Lucide icon.
- Active category is visually highlighted with the accent color.

### `NewsCard`
- Displays article image, source badge, date, title (2-line clamp), and description.
- **AI Summarize** — Calls `POST /api/news/summarize`; displays the response with a typewriter animation (15ms per character) and a blinking cursor.
- **Save** — Saves the article (with any generated AI summary) to the user's library via `POST /api/library/save`. Button state toggles to "Saved" (green) on success.
- **Read** — Opens the source URL in a new tab.

### `SavedArticleCard`
- Similar layout to `NewsCard`, tailored for saved articles.
- **Toggle Summary** — Expands/collapses the stored AI summary inline.
- **Remove** — Calls `DELETE /api/library/:id`; removes the card from the list.
- **Read Full Article** — Opens the source URL.

### `AuthModal`
- Toggleable Login / Register form.
- **OAuth** — Google and GitHub buttons link directly to backend OAuth initiation URLs.
- **Email/Password Form** — Glassmorphic input fields with icon decorations. Calls `AuthContext.login()` or `AuthContext.register()`.
- Error messages displayed inline. Loading state disables submission.

### `ProtectedRoute`
- Checks `AuthContext.user` and `loading`.
- Shows a spinner during auth check; redirects to `/auth` if not logged in.

---

## State Management

### `AuthContext`

A React Context provider that manages the global user session:

| Value         | Type                                | Purpose                              |
| ------------- | ----------------------------------- | ------------------------------------ |
| `user`        | `User \| null`                      | The currently authenticated user     |
| `loading`     | `boolean`                           | `true` while the initial `/auth/me` call is in flight |
| `login()`     | `(email, password) => Promise`      | Email/password login                 |
| `register()`  | `(name, email, password) => Promise`| Account registration                 |
| `logout()`    | `() => Promise`                     | Ends the session                     |
| `refreshUser()`| `() => Promise`                    | Re-fetches user from `/auth/me`      |

On mount, `AuthProvider` calls `refreshUser()` to restore the session from the server-side cookie (automatic via `withCredentials: true`).

---

## API Layer

All HTTP requests go through a shared Axios instance (`api/axios.ts`):

```ts
baseURL: "http://localhost:5000"
withCredentials: true    // Send session cookies
Content-Type: application/json
```

Each API module (`authApi`, `newsApi`, `libraryApi`) exports typed functions that abstract endpoint URLs and response parsing.

---

## Design System

The frontend uses a custom dark-mode design system defined entirely in CSS custom properties (`index.css`):

### Color Palette
- **Backgrounds:** Near-black (`#06060e`) primary, with transparent white layers for glass surfaces.
- **Text:** Three tiers — primary (`#e8ecf4`), secondary (55% white), tertiary (35% white).
- **Accent:** Purple-blue gradient (`#667eea → #764ba2`), used for CTAs, highlights, and the `gradient-text` utility.
- **Semantic:** Success (green), Warning (yellow), Danger (red).

### Glassmorphism
Two reusable classes:
- `.glass` — Subtle background (`4% white`) + `blur(16px)` backdrop filter + subtle border.
- `.glass-strong` — Elevated variant (`6% white`) + `blur(24px)` + medium border. Used for the navbar and auth modal.

### Animations
- `fadeIn` — Entrance animation for cards (translateY + opacity).
- `shimmer` — Skeleton loading animation.
- `pulse-glow` — Typewriter cursor glow effect.
- `float` — Gentle vertical bobbing.

### Typography
- **Font:** Inter (weights 300–900) loaded from Google Fonts.
- **Tracking:** Tight letter-spacing (`-0.02em` to `-0.03em`) on headings for a modern feel.

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app starts at `http://localhost:5173` by default (Vite).

### Build for Production

```bash
npm run build    # TypeScript compile + Vite build → dist/
npm run preview  # Preview the production build locally
```

---

## Type Definitions

```ts
interface Article {
  title: string;
  description: string;
  url: string;
  urlToImage: string;
  source: string;
  publishedAt: string;
  content?: string;
  author?: string;
}

interface SavedArticle extends Article {
  _id: string;
  userId: string;
  aiSummary: string;
  createdAt: string;
}

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
}

interface NewsResponse {
  status: string;
  totalResults: number;
  articles: Article[];
}
```
