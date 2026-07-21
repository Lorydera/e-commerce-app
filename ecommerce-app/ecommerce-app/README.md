# Exclusive — Full E-Commerce Website

Built for KodeCamp 6.0 Stage 6 (Advanced Component Patterns). Replicates the
"Full E-Commerce Website UI/UX Design" Figma community layout (homepage,
sign up, log in, account, wishlist, product details, cart, 404).

## Setup

```bash
npm install
cp .env.example .env.local  
VITE_FIREBASE_API_KEY=AIzaSyAmCCaDqSJ8s7T8w7JkGWSmvC4JcQo92NE
VITE_FIREBASE_AUTH_DOMAIN=e-commerce-app-77bb0.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=e-commerce-app-77bb0
VITE_FIREBASE_STORAGE_BUCKET=e-commerce-app-77bb0.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=732549395104
VITE_FIREBASE_APP_ID=1:732549395104:web:f27d34abad17fb60048fc5 
npm run dev
```

To get Firebase keys: [Firebase console](https://console.firebase.google.com) →
create a project → Build → Authentication → Sign-in method → enable
**Email/Password** → Project settings → your web app → copy the config
values into `.env.local`.

```bash
npm run build      # production build
npm run preview    # preview the production build locally
```

## Deploying

```bash
vercel
```

Add the same six `VITE_FIREBASE_*` variables from `.env.local` as
Environment Variables in the Vercel project settings (Vercel doesn't read
`.env.local` from the repo).

## Where the required patterns live

| Requirement | File | Notes |
|---|---|---|
| `useAuth` custom hook | `src/hooks/useAuth.js` | Only file that imports `firebase/auth`. No JSX. Returns `{ user, signUp, logIn, logOut, loading, error }`. Consumed by `SignUp.jsx`, `Login.jsx`, `Navbar.jsx`, `Account.jsx`, `withAuth.jsx`. |
| `useForm` custom hook | `src/hooks/useForm.js` | Shared field state + validation runtime. `SignUp.jsx` and `Login.jsx` each pass their own validator schema built from the shared `validators` export — no duplicated validation logic. |
| `withAuth` HOC | `src/hocs/withAuth.jsx` | Wraps `Cart`, `Wishlist`, and `Account` (exported pre-wrapped from their page files). Redirects to `/login` when there's no user, forwards `{...props}`, and sets `displayName` to `WithAuth(Component)` for DevTools. |
| `Toggle` render prop | `src/components/Toggle.jsx` | Contains only on/off state — no business logic. Used in three places: the wishlist heart icon on `ProductCard.jsx` and `ProductDetails.jsx`, and the expand/collapse sections on `Account.jsx` (plus the Navbar's account dropdown). |

## State management

Redux Toolkit (`src/store`) holds three slices:
- `auth` — mirrors Firebase's auth state (kept in sync by `useAuth`'s
  `onAuthStateChanged` subscription) so any component can read the
  logged-in user without importing Firebase.
- `cart` — cart line items, quantities.
- `wishlist` — wishlisted products.

## Notes on the Figma reference

This was built from the written screen list and requirements rather than
live access to the Figma canvas (fetching a Figma URL only returns the
page shell, not the design data). Layout, spacing, and copy follow common
conventions from the same design (e.g. flash-sale grid, red/black accent,
sidebar categories) — swap in exact colors/spacing from Figma's Inspect
panel in `tailwind.config.js` and the page files if you have edit access
to the file for a pixel-exact match.
