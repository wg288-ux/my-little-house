# 🏠 My Little House

A gamified household management app where roommates share a cartoon-style virtual home. Built with Next.js, Tailwind CSS, and local state management.

---

## Project Overview

My Little House transforms chore coordination into a collaborative game. Roommates share a virtual home, complete tasks to earn credits, and unlock avatar cosmetics — all without anyone having to be "the nag."

### Pages
| Page | Route | Description |
|---|---|---|
| Onboarding | `/onboarding` | 4-step flow: Account → Household → Avatar → Invite |
| Home | `/` | Virtual house view, weekly progress, task summary |
| Tasks | `/tasks` | Full task management with filters |
| Wish List | `/wishlist` | Shared suggestion board with upvoting + convert-to-task |
| Leaderboard | `/leaderboard` | Household + global weekly rankings |
| Profile | `/profile` | Avatar, credits, cosmetic unlocks, invite code, premium upsell |

### Core User Flows
1. **Onboarding & Household Setup** — Create account → Create/Join household → Customize avatar → Invite roommates
2. **Task Creation & Assignment** — Tap + → Fill details (name, notes, due date, assignee, difficulty) → AI suggestion shown → Task appears on shared home
3. **Task Completion & Credit Award** — Mark complete → Credits awarded → Animation plays → Household progress bar updates

---

## PRD → Code Mapping

| PRD Requirement | Implementation |
|---|---|
| §5.1 Household setup + invite code/link | `pages/onboarding.js` – StepHousehold, JOIN_HOUSEHOLD / SETUP_HOUSEHOLD reducers |
| §5.1 Equal admin permissions | `lib/AppContext.js` – all members stored equally, no owner role |
| §5.2 Customizable avatars (type, color, outfit) | `pages/onboarding.js` – StepAvatar; `components/Avatar.js` |
| §5.2 Cosmetic unlocks via credits | `pages/profile.js` – Cosmetics section with credit-gated items |
| §5.3 Task creation with name, description, due date, assignee | `components/AddTaskModal.js` |
| §5.3 Push notification simulation | `components/NavBar.js` – badge count on Tasks nav item |
| §5.3 Shared home with exclamation-mark alerts | `components/VirtualHouse.js` – alert badges animate on house |
| §5.4 Task credit system | `lib/store.js` – CREDIT_VALUES; `lib/AppContext.js` – COMPLETE_TASK reducer |
| §5.4 Credits visible to all members | `pages/index.js` – weekly contributions section; `pages/leaderboard.js` |
| §5.5 Weekly household goal + progress bar | `components/WeeklyProgress.js` + `lib/store.js` WEEKLY_GOAL |
| §5.6 Shared wish list with upvoting | `pages/wishlist.js` – VOTE_WISH_LIST reducer |
| §5.6 Convert wish list items to tasks | `pages/wishlist.js` – CONVERT_WISH_TO_TASK reducer with due date |
| §6 Flow 1: Onboarding 6-step | `pages/onboarding.js` |
| §6 Flow 2: Task creation with AI pre-fill | `components/AddTaskModal.js` – AI suggestion from `getAISuggestedTask()` |
| §6 Flow 3: Task completion + animation | `components/ConfettiCelebration.js` |
| §8 North Star: tasks completed per week | `components/WeeklyProgress.js` – credit tracking proxy |
| §8 Supporting: % tasks completed without follow-up | Credits system removes need for nagging |
| §8 Supporting: % roommates completing ≥1 task | Tracked in `pages/leaderboard.js` member section |
| §9 Remove social pressure via automation | AI suggestion + equal admin; no designated nag |
| §9 Prevent power imbalances | All members equal in `lib/AppContext.js` |
| §11 Freemium model | `pages/profile.js` – Premium upsell card |
| §11 Cosmetic IAP | `pages/profile.js` – Cosmetic section with owned/locked states |
| §11 Per-household pricing | Pricing shown as household-level in profile |
| §12 Global leaderboard (optional) | `pages/leaderboard.js` – Global Houses section |

---

## File Structure

```
my-little-house/
├── pages/
│   ├── _app.js           # App wrapper + context provider
│   ├── index.js          # Home (virtual house, weekly progress)
│   ├── onboarding.js     # 4-step onboarding flow
│   ├── tasks.js          # Task management with filters
│   ├── wishlist.js       # Shared wish list with voting
│   ├── leaderboard.js    # Weekly rankings (household + global)
│   └── profile.js        # Profile, avatar, cosmetics, premium
├── components/
│   ├── NavBar.js         # Top header + bottom nav
│   ├── VirtualHouse.js   # Cartoon shared home with alerts
│   ├── TaskCard.js       # Reusable task card
│   ├── AddTaskModal.js   # Task creation bottom sheet
│   ├── WeeklyProgress.js # Weekly goal progress bar
│   ├── Avatar.js         # Avatar renderer
│   └── ConfettiCelebration.js  # Task completion animation
├── lib/
│   ├── AppContext.js     # React context + useReducer state
│   └── store.js          # Data types, helpers, initial state
├── styles/
│   └── globals.css       # Tailwind + design tokens + animations
├── package.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── .gitignore
└── README.md
```

---

## Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
# http://localhost:3000
```

The app will redirect to `/onboarding` on first visit. After completing onboarding, state is persisted to `localStorage`.

---

## GitHub Setup

```bash
# Initialize repo
git init

# Stage all files
git add .

# Initial commit
git commit -m "feat: initial My Little House prototype"

# Add remote (replace with your repo URL)
git remote add origin https://github.com/YOUR_USERNAME/my-little-house.git

# Push
git push -u origin main
```

---

## Vercel Deployment

### Option A: Via Vercel Dashboard (recommended)
1. Push code to GitHub (steps above)
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click **"Add New Project"**
4. Import your GitHub repo `my-little-house`
5. Vercel auto-detects Next.js — no build settings needed
6. Click **"Deploy"**
7. Your app is live at `https://my-little-house-xxx.vercel.app`

### Option B: Via Vercel CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```

### Build Settings (auto-detected, no changes needed)
| Setting | Value |
|---|---|
| Framework | Next.js |
| Build Command | `npm run build` |
| Output Directory | `.next` |
| Install Command | `npm install` |

### Environment Variables
No environment variables required. All state is client-side (`localStorage`).

---

## Design Notes

- **Font**: Fredoka One (display) + Nunito (body)
- **Color palette**: Sage green, warm cream, blush, sky blue, sun yellow
- **Mobile-first**: Designed for 375–480px viewport with bottom nav
- **State**: `useReducer` + `localStorage` for prototype persistence
- **No backend required**: All data is in-memory with localStorage fallback

---

## Ambiguities in PRD (noted, not guessed)

1. **Section 10 missing** — PRD jumps from §9 to §11. No action taken; no content invented.
2. **AI scheduling (premium feature)** — PRD describes AI auto-scheduling as a premium feature but also mentions it in the free MVP AI layer. Implemented AI *suggestions* (day-of-week task prompts) as free; scheduling automation shown as premium.
3. **Credit values per task** — PRD doesn't specify exact credit amounts. Implemented: Easy=5, Medium=10, Hard=20, matching the spirit of the PRD's difficulty-based system.
4. **Photo evidence for task completion** — Listed as future feature. Not implemented, but noted in the "Mark Complete" action as optional.
5. **Cultivation system** — Post-MVP roadmap item. Not implemented.
