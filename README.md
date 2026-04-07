# Dev Q&A Platform

A professional, scalable question-and-answer community platform built for developers. Powered by **Next.js (App Router)**, **Appwrite**, and a modern **Enterprise SaaS Design System**.

---

## 🚀 Features

- ✅ **User Authentication** — Secure email/password login & registration with Appwrite Auth
- ✅ **Ask Questions** — Rich markdown editor for drafting detailed technical questions
- ✅ **Answers & Comments** — Threaded answers and per-answer comments
- ✅ **Voting System** — Upvote/downvote on questions and answers, tied to user reputation
- ✅ **User Profiles** — Track reputation, questions asked, and answers given
- ✅ **Tag System** — Filter questions by technology tags
- ✅ **Search** — Client-side instant filtering across titles, content, and tags
- ✅ **Pagination** — Question list paginated in increments of 25
- ✅ **Markdown Support** — Full MDX rendering in question and answer content
- ✅ **Light / Dark Mode** — Fully compliant dual-mode theme with token-based CSS

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Backend & Database | Appwrite (Cloud or Self-hosted) |
| Styling | Tailwind CSS + Custom HSL Token Design System |
| State Management | Zustand |
| UI Components | Radix UI, Tabler Icons, Lucide React |
| Markdown | `@uiw/react-md-editor` |
| Animations | Framer Motion |

---

## 📁 Project Structure

```
src/
├── app/                        # Next.js App Router pages & layouts
│   ├── (auth)/                 # Authentication group route (no header/footer)
│   │   ├── login/              # Login page
│   │   └── register/           # Register page
│   ├── api/                    # Backend API route handlers
│   │   ├── answer/             # POST /api/answer — Submit an answer
│   │   └── vote/               # POST /api/vote  — Submit a vote
│   ├── components/             # Layout-level components (used across pages)
│   │   ├── Header.tsx          # Sticky top navigation bar
│   │   ├── Footer.tsx          # Site footer
│   │   ├── HeroSection.tsx     # Homepage hero (server component)
│   │   ├── HeroSectionHeader.tsx # Hero headline & CTA
│   │   ├── LatestQuestions.tsx # Fetches & renders the 10 latest questions
│   │   └── TopContributers.tsx # Fetches & ranks top-reputation users
│   ├── questions/              # Questions hub
│   │   ├── page.tsx            # Questions list with search, tags, pagination
│   │   ├── Search.tsx          # Client-side live search input
│   │   ├── ask/                # Ask a new question
│   │   └── [quesId]/
│   │       └── [quesName]/     # Question detail route (SEO-friendly slug)
│   │           ├── page.tsx    # Full question + answers + comments view
│   │           ├── EditQuestion.tsx   # Inline edit trigger
│   │           ├── DeleteQuestion.tsx # Delete with confirmation
│   │           └── edit/       # Edit question form page
│   ├── users/
│   │   └── [userId]/           # User public profile page
│   ├── layout.tsx              # Root layout — fonts, ThemeProvider, metadata
│   ├── globals.css             # Global CSS design tokens (HSL variables)
│   └── page.tsx                # Homepage — Hero + LatestQuestions + TopContributors
│
├── components/                 # Reusable shared UI components
│   ├── QuestionCard.tsx        # Card rendering a single question in lists
│   ├── QuestionForm.tsx        # Shared form for asking & editing questions
│   ├── Answers.tsx             # Renders all answers for a question
│   ├── Comments.tsx            # Renders comments on an answer
│   ├── VoteButtons.tsx         # Upvote / downvote UI + logic
│   ├── Pagination.tsx          # Controlled pagination component
│   ├── RTE.tsx                 # Rich Text Editor (Markdown)
│   ├── dashboard/              # Dashboard-specific widgets
│   ├── magicui/                # Animation/visual effect components
│   ├── theme/                  # ThemeProvider, ThemeToggle
│   └── ui/                     # Primitive UI components (Button, Input, etc.)
│
├── models/                     # Appwrite data layer abstraction
│   ├── name.ts                 # DB/collection/bucket name constants
│   ├── client/                 # Browser-side Appwrite client & helpers
│   │   └── config.ts
│   └── server/                 # Server-side Appwrite Node.js SDK client
│       └── config.ts
│
├── store/                      # Global state (Zustand)
│   └── Auth.ts                 # Auth store — user session, preferences, reputation
│
├── utils/                      # Pure utility functions
│   ├── slugify.ts              # Converts question title to a URL slug
│   ├── relativeTime.ts         # Formats timestamps (e.g. "3 hours ago")
│   └── cn.ts                   # Tailwind class merging helper
│
├── lib/                        # Third-party library wrappers
├── types/                      # Shared TypeScript type definitions
├── static/                     # Static assets
└── middleware.ts               # Next.js middleware (auth protection on routes)
```

---

## 🔄 Application Workflow

### 1. Authentication Flow
```
User visits site → middleware.ts checks session via Appwrite
  ├─ Logged in  → Proceeds to page
  └─ Not logged in → Redirected to /login (if accessing protected route)

/login  → Appwrite Auth → Session stored → Zustand Auth store hydrated
/register → Creates Appwrite account + user prefs (reputation: 0)
```

### 2. Asking a Question
```
User clicks "Ask Question" → /questions/ask
  → QuestionForm.tsx renders editor (title, content via RTE.tsx, tags, image upload)
  → On submit: Creates Appwrite document in `questions` collection
  → Redirected to the new question detail page
```

### 3. Answering & Voting
```
User opens /questions/[quesId]/[quesName]
  → page.tsx (Server Component) fetches question + answers + vote totals from Appwrite
  → Answers.tsx renders each answer with Comments.tsx nested below
  → VoteButtons.tsx calls POST /api/vote → updates vote document + user reputation
  → Answer form calls POST /api/answer → creates answer document
```

### 4. Data Layer (Appwrite Collections)
| Collection | Purpose |
|---|---|
| `questions` | Stores all question documents |
| `answers` | Stores all answers, linked by `questionId` |
| `votes` | Stores votes (type: question/answer + typeId) |
| `comments` | Stores comments linked to answers |

---

## ⚙️ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18+
- [Appwrite](https://appwrite.io/) (self-hosted or cloud project)

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and fill in your Appwrite project credentials:
```env
NEXT_PUBLIC_APPWRITE_PROJECT_ID=your_project_id
APPWRITE_API_KEY=your_server_api_key
...
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### 4. Build for Production
```bash
npm run build
npm start
```

---

## 🎨 Design System

All visual tokens (colors, radius, spacing) are defined in `src/app/globals.css` using CSS custom properties:

```css
:root {
  --primary:    221.2 83.2% 53.3%;   /* Indigo blue */
  --background: 0 0% 99%;            /* Near-white */
  --card:       0 0% 100%;           /* Pure white cards */
  --border:     214.3 31.8% 91.4%;   /* Subtle dividers */
}
```

To rebrand the platform, you only need to change these root tokens — all components inherit them automatically.

---

## 📄 License

MIT — feel free to use, modify, and build on top of this project.