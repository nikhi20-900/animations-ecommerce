# LUMEN UI/UX & Motion Architecture Audit

**Document Version:** 1.0  
**Phase:** Phase 1 — Foundation & Motion System Setup  
**Date:** March 2026  
**Project:** LUMEN (`animations-ecommerce`)  
**Design Target:** Premium, cinematic, highly interactive ecommerce experience inspired by 21st.dev, Nike, and Apple.

---

## 1. Executive Summary

This architecture audit evaluates the current state of the LUMEN frontend codebase across visual hierarchy, motion architecture, component reusability, performance bottlenecks, and accessibility. 

The LUMEN platform currently runs on Next.js 15 App Router, React 18, Tailwind CSS v3, Framer Motion v12, GSAP v3.14 (with ScrollTrigger), and Lenis v1.3. While the project possesses strong initial visual foundations (dark luxury theme, neon orange/amber accents, bold typography, glassmorphism), it suffers from **animation fragmentation**, **absence of unified motion tokens**, **missing Lenis-GSAP scroll ticker synchronization**, **unthrottled event listeners**, and **zero OS-level `prefers-reduced-motion` accessibility support**.

---

## 2. Current Architecture

### 2.1 Tech Stack Overview
- **Framework:** Next.js 15.5.12 (App Router)
- **UI Runtime:** React 18.3.1 / React DOM 18.3.1
- **Styling:** Tailwind CSS 3.4.15 + PostCSS + Vanilla CSS utilities
- **Motion Libraries:**
  - `framer-motion` (^12.34.3) — Component-level animations, layout transitions, gesture physics
  - `gsap` (^3.14.2) + `ScrollTrigger` — Scroll-triggered timeline reveals and pinning
  - `lenis` (^1.3.17 via `lenis/react`) — Smooth inertia scrolling
- **Component Primitives:** `@radix-ui/react-slot` (^1.2.4), `class-variance-authority` (^0.7.1), `clsx`, `tailwind-merge`
- **Icons:** `lucide-react` (^0.575.0)
- **Backend / Database:** `@supabase/ssr` (^0.10.2), `@supabase/supabase-js` (^2.104.0)

### 2.2 Application Routing Structure
```
app/
├── (auth)/
│   ├── layout.tsx              # Centered auth container
│   ├── login/page.tsx          # Sign-in form
│   └── register/page.tsx       # Sign-up form
├── admin/
│   ├── layout.tsx              # Admin sidebar layout wrapper
│   ├── page.tsx                # Admin overview dashboard
│   ├── customers/page.tsx      # Customer management
│   ├── orders/page.tsx         # Order management
│   ├── overview/page.tsx       # Analytics view
│   ├── products/page.tsx       # Product inventory CRUD
│   └── settings/page.tsx       # Store configuration
├── api/
│   ├── orders/route.ts         # Order placement & retrieval
│   ├── products/route.ts       # Products data endpoint
│   ├── users/route.ts          # User management
│   └── wishlist/route.ts       # User wishlist API
├── auth/callback/route.ts      # Supabase OAuth callback
├── cart/page.tsx               # Dedicated full-page cart
├── checkout/
│   ├── page.tsx                # Multi-step checkout form & summary
│   └── success/page.tsx        # Order confirmation screen
├── products/
│   ├── page.tsx                # Catalog with filtering & sorting
│   └── [id]/page.tsx           # Dynamic PDP with gallery & selector
├── globals.css                 # Global styles, font imports, glass/glow classes
├── layout.tsx                  # Root layout (HTML, Body, ClientLayout)
├── page.tsx                    # Homepage composition
└── template.tsx                # Page transition wrapper (<PageTransition>)
```

### 2.3 Provider Hierarchy (`ClientLayout.tsx`)
```
<AuthProvider>
  <CartProvider>
    <WishlistProvider>
      <ToastProvider>
        <SmoothScrollProvider> (Lenis React)
          <Navbar />
          <CartDrawer />
          <SearchModal />
          <main>{children}</main>
          <Footer />
          <BackToTop />
        </SmoothScrollProvider>
      </ToastProvider>
    </WishlistProvider>
  </CartProvider>
</AuthProvider>
```

---

## 3. Current Homepage Structure

The homepage (`app/page.tsx`) consists of 7 distinct narrative sections:

| # | Section Component | Purpose & Visual Technique | Primary Motion Tool |
|---|---|---|---|
| 1 | `HeroSection.tsx` | Apple-style headline ("Run Faster."), ambient aurora glows, floating shoe glass card, 2 floating product chips, scroll indicator | Framer Motion (`useScroll`, `useTransform`, CSS keyframes) |
| 2 | `ScrollStory.tsx` | "FeatherLight Foam" nitrogen-sole story, dual rotating orbital rings, 3 key metrics (`4.0 oz`, `60%`, `∞`) | GSAP `ScrollTrigger` + Framer Motion scale |
| 3 | `FeatureSection.tsx` | Two alternating feature blocks ("FeatherLight Foam" & "Maximum Energy Return") with stat chips and parallax images | GSAP `ScrollTrigger` + Framer Motion parallax |
| 4 | `ColorVariants.tsx` | Interactive shoe colorway switcher (Onyx Black, Chalk White, Volt Orange, Phantom Grey) with animated swatch rings & dynamic backdrop glow | Framer Motion `AnimatePresence` + `layoutId` |
| 5 | `LifestyleSection.tsx` | "Seen in the Wild" 3-item lifestyle mosaic grid with scroll-driven zoom and hover micro-interactions | Framer Motion (`whileInView`, `useScroll`) |
| 6 | `FeaturedProducts.tsx`| Curated 4-product grid from `data/products.ts` with quick-actions | GSAP `ScrollTrigger` + `stagger` |
| 7 | `BrandStory.tsx` | "BORN FROM MOVEMENT" pinned storytelling section with scrubbed text reveals and spinning kinetic architecture badge | GSAP `ScrollTrigger` (`pin: true, scrub: 1`) |

---

## 4. Current Animation Architecture

The existing repository uses three distinct animation layers without unified tokens:

1. **Framer Motion Layer:**
   - Page transitions (`PageTransition.tsx`): opacity and y-offset transitions.
   - Hero scroll parallax (`HeroSection.tsx`): `useScroll` with `useTransform` translating headlines by `120px` and fading out at `scrollYProgress = 0.6`.
   - Colorway switcher (`ColorVariants.tsx`): cross-fading shoe images with rotation and scale.
   - Drawers and Modals (`CartDrawer.tsx`, `SearchModal.tsx`): spring-driven slide and backdrop fade.
   - Interactive micro-states: Wishlist heart scale pulse, quick-add reveal, button state morphing.

2. **GSAP & ScrollTrigger Layer:**
   - Timeline reveals (`ScrollStory.tsx`, `FeatureSection.tsx`, `FeaturedProducts.tsx`, `ProductGrid.tsx`): using `gsap.context()` and `gsap.fromTo()` targeting `.reveal-item` or ref arrays.
   - Pinned scrub animation (`BrandStory.tsx`): `ScrollTrigger.create({ pin: true, scrub: 1 })`.

3. **CSS Keyframe Layer:**
   - Ambient background glow animations: `aurora-pulse` (8s), `aurora-drift` (12s), `aurora-drift-reverse` (14s), `gradient-shift` (4s), `spin-slow` (20s).

---

## 5. Current Design System

### 5.1 Color Palette
- **Background (`#0B0B0C`):** Deep OLED black.
- **Surface (`#111113`):** Elevated card base.
- **Surface-2 (`#18181B`):** Secondary card layer.
- **Primary (`#FF6A00`):** Electric performance orange.
- **Secondary (`#FFB800`):** High-energy amber yellow.
- **Text Primary (`#F5F5F7`):** Apple-standard crisp off-white.
- **Text Muted (`#9CA3AF`):** Gray 400 for subtext.
- **Text Dim (`#6B7280`):** Gray 500 for captions and timestamps.
- **Border (`#1F1F22`):** Subtle dark separator.
- **Border-Light (`#2A2A2E`):** Interactive border hover.

### 5.2 Typography Scale
- **Display 2XL:** `clamp(3.5rem, 10vw, 8rem)` (line-height: 0.95, tracking: -0.04em)
- **Display XL:** `clamp(2.5rem, 7vw, 5.5rem)` (line-height: 1.0, tracking: -0.03em)
- **Display LG:** `clamp(2rem, 5vw, 4rem)` (line-height: 1.05, tracking: -0.025em)
- **Letter Spacing:** `tightest: -0.05em`, `tighter: -0.03em`, `apple: -0.025em`

### 5.3 Glassmorphism & Elevation
- `.glass`: `rgba(255, 255, 255, 0.04)` with `backdrop-filter: blur(20px)` and subtle white border.
- `.glass-strong`: `rgba(17, 17, 19, 0.85)` with `backdrop-filter: blur(24px)`.
- `.glass-nav`: `rgba(11, 11, 12, 0.72)` with `backdrop-filter: saturate(180%) blur(20px)`.
- Glow shadows: `.glow-primary` (`rgba(255, 106, 0, 0.25)`), `.glow-white` (`rgba(255, 255, 255, 0.08)`).

---

## 6. Current Responsive Strategy

- Fluid typography via CSS `clamp()` for responsive hero titles without breakpoint jumping.
- Mobile drawer navigation in `Navbar.tsx` with slide-down glass card.
- Adaptive grids (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3/4`) across product listing and featured blocks.
- Cart Drawer adapting to 100vw on mobile and 500px fixed width on `sm:` screens.
- Mobile bottom padding and fixed action bars accommodating device navigation bars.

---

## 7. Existing Reusable Components

| Component | Location | Role | State & Logic |
|---|---|---|---|
| `Button` | `components/ui/Button.tsx` | Radix Slot / CVA button with glowing hover pseudo-element | Multiple variants (`default`, `outline`, `secondary`, `ghost`, `link`) |
| `BackToTop` | `components/ui/BackToTop.tsx` | Fixed floating scroll-to-top button | `show` state based on scroll offset |
| `Skeletons` | `components/ui/Skeletons.tsx` | Loading states for cards, grids, PDP, and cart | Pure presentational pulse animations |
| `Navbar` | `components/layout/Navbar.tsx` | Fixed floating header with scroll state and cart badge | Framer Motion layoutId active pill, mobile menu |
| `Footer` | `components/layout/Footer.tsx` | Multi-column footer with social links & stagger entrance | Framer Motion `whileInView` |
| `SearchModal` | `components/layout/SearchModal.tsx` | Cmd+K global product search modal | Client-side filter, keyboard navigation |
| `ProductCard` | `components/product/ProductCard.tsx` | Product grid item with wishlist toggle & quick add | Framer Motion hover lift & quick-add slide |
| `ProductGallery` | `components/product/ProductGallery.tsx`| PDP image viewer with thumbnails and cross-fade | Active thumbnail state & AnimatePresence |
| `ProductInfo` | `components/product/ProductInfo.tsx` | PDP details, size selector, warranty chips | Sticky sidebar layout |
| `AddToCart` | `components/product/AddToCart.tsx` | Multi-state animated button (Idle → Adding → Added) | Timer-based state transitions with cart dispatch |
| `SizeSelector` | `components/product/SizeSelector.tsx` | Interactive shoe size grid with spring indicator | `layoutId="size-indicator"` |
| `FiltersUI` | `components/product/FiltersUI.tsx` | Category pill filter with animated background pill | `layoutId="filter-pill"` |
| `ProductGrid` | `components/product/ProductGrid.tsx` | Staggered grid container | GSAP ScrollTrigger item entrance |
| `CartDrawer` | `components/cart/CartDrawer.tsx` | Slide-out cart with quantity controls and subtotal | Context-backed state with spring physics |

---

## 8. Problems & Inconsistencies Identified

### 8.1 Motion Fragmentation
- **Dual Scroll Engines:** Simple card reveals and section headings are split arbitrarily between GSAP (`FeaturedProducts`, `ProductGrid`, `FeatureSection`, `ScrollStory`) and Framer Motion (`HeroSection`, `LifestyleSection`, `Navbar`).
- **Hardcoded Easing Curves:** Cubic bezier curves like `[0.22, 1, 0.36, 1]` and durations `0.4s`, `0.6s`, `0.8s`, `0.9s`, `1.2s` are copied verbatim into separate files rather than referenced from a token library.
- **Lenis-GSAP Desynchronization:** `SmoothScrollProvider.tsx` mounts `<ReactLenis>`, but GSAP `ScrollTrigger.update` is never bound to Lenis's scroll event, causing potential micro-stutter/jitter during scroll-pinned animations on high-refresh-rate displays.

### 8.2 CSS & Keyframe Duplication
- The keyframes `aurora-pulse`, `aurora-drift`, and `gradient-shift` are defined in `tailwind.config.ts` and identically re-declared in `app/globals.css`.

### 8.3 Accessibility Deficits
- **No `prefers-reduced-motion` Handling:** Zero checks for reduced motion in CSS animations or Framer Motion components. Users with vestibular disorders experience continuous rotation (`animate-spin-slow`), looping floating movements (`float`), and ambient pulsing.

### 8.4 Performance Gotchas
- `BackToTop.tsx` used a raw `window.addEventListener('scroll')` without throttling, triggering state recalculations on every scroll tick.
- Multiple high-radius CSS blur filters (`blur-[140px]`, `blur-[120px]`, `blur-[100px]`) running simultaneously in hero background layers.
- Standard HTML `<img>` elements used throughout PDP and catalog instead of optimized responsive loading.

---

## 9. Comprehensive Component Classification

| Component | Status | Rationale | Planned Action for Future Phases |
|---|---|---|---|
| `context/AuthContext.tsx` | **KEEP** | Robust Supabase session management & role checking | Keep intact. |
| `context/CartContext.tsx` | **KEEP** | Complete reducer-based ecommerce cart management | Keep intact. |
| `context/WishlistContext.tsx`| **KEEP** | Clean wishlist context with toggle & lookup | Keep intact. |
| `context/ToastContext.tsx` | **KEEP** | Functional auto-dismissing toast provider with spring anim | Enhance toast animations with motion tokens in Phase 2. |
| `components/layout/Navbar.tsx` | **IMPROVE** | Excellent base layout; needs unified motion tokens and reduced-motion guard | Standardize spring parameters in Phase 2. |
| `components/layout/Footer.tsx` | **IMPROVE** | Clean structure; migrate stagger variants to centralized `Stagger` primitive | Update to motion primitives in Phase 2. |
| `components/layout/SearchModal.tsx` | **KEEP** | Keyboard-accessible, responsive, clean backdrop | Connect to motion tokens in Phase 2. |
| `components/cart/CartDrawer.tsx` | **IMPROVE** | Excellent functionality; standardize drawer spring tokens | Standardize spring stiffness/damping in Phase 2. |
| `components/ui/Button.tsx` | **IMPROVE** | Good CVA base; can support magnetic attraction and polished shine micro-interactions | Enhance with motion tokens in Phase 2. |
| `components/ui/BackToTop.tsx` | **IMPROVE** | Replace raw scroll listener with Framer Motion `useScroll` event | Fix scroll listener in Phase 1 foundation. |
| `components/ui/Skeletons.tsx` | **KEEP** | Clean placeholder skeletons | Keep intact. |
| `components/product/ProductCard.tsx` | **IMPROVE** | Strong card layout; hover interactions will benefit from motion tokens | Polish micro-interactions in Phase 2. |
| `components/product/ProductGallery.tsx` | **IMPROVE** | Clean image switcher; standardize AnimatePresence transitions | Tokenize crossfade in Phase 2. |
| `components/product/ProductInfo.tsx` | **IMPROVE** | Stagger entrance can be unified using `<StaggerContainer>` | Refactor stagger in Phase 2. |
| `components/product/AddToCart.tsx` | **KEEP** | Great multi-state button feedback with swipe overlay | Keep intact. |
| `components/product/SizeSelector.tsx` | **KEEP** | LayoutId spring selection pill works smoothly | Keep intact. |
| `components/product/FiltersUI.tsx` | **KEEP** | Smooth layoutId pill transition | Keep intact. |
| `components/product/ProductGrid.tsx` | **REFACTOR** | Currently uses manual GSAP array refs for simple stagger | Migrate to `<StaggerContainer>` in Phase 2. |
| `components/home/HeroSection.tsx` | **IMPROVE** | Strong visual composition; unify motion tokens and add reduced motion guard | Tokenize in Phase 2. |
| `components/home/ScrollStory.tsx` | **REFACTOR** | Mixes GSAP and Framer Motion unnecessarily for text reveals | Standardize scroll timeline in Phase 2. |
| `components/home/FeatureSection.tsx` | **REFACTOR** | Manual DOM querySelector GSAP calls | Unify with `<Reveal>` and `<Parallax>` primitives in Phase 2. |
| `components/home/ColorVariants.tsx` | **IMPROVE** | Interactive switcher works well; standardize easing tokens | Connect to motion tokens in Phase 2. |
| `components/home/LifestyleSection.tsx` | **IMPROVE** | Clean mosaic; standardize image zoom transitions | Connect to motion tokens in Phase 2. |
| `components/home/FeaturedProducts.tsx`| **REFACTOR** | Uses GSAP array refs for basic scroll stagger | Replace with `<StaggerContainer>` in Phase 2. |
| `components/home/BrandStory.tsx` | **IMPROVE** | Keep GSAP pinning/scrubbing as it is genuinely complex; standardize easings | Polish timeline in Phase 2. |
| `components/providers/SmoothScrollProvider.tsx` | **IMPROVE** | Needs GSAP ScrollTrigger ticker integration | Implement synchronization in Phase 1. |
| `components/providers/PageTransition.tsx` | **IMPROVE** | Connect to centralized motion tokens | Connect in Phase 1. |

---

## 10. Recommended Phase 2 & Beyond Roadmap

1. **Phase 2 — Polish & Motion System Adoption:**
   - Migrate homepage sections (`FeaturedProducts`, `FeatureSection`, `ScrollStory`, `LifestyleSection`) to the new motion primitives (`FadeIn`, `Reveal`, `Stagger`, `Parallax`).
   - Add magnetic cursor attraction to key CTA buttons using `<Magnetic>`.
   - Standardize all spring and easing curves to `lib/motion.ts`.

2. **Phase 3 — Interactive Micro-Interactions & 21st.dev Upgrades:**
   - Implement interactive product card tilt effects and 360 preview badges.
   - Refine cart drawer layout and item entry/exit animations.
   - Add kinetic typography reveals for hero headers.

3. **Phase 4 — Performance & Asset Optimization:**
   - Convert remote and local images to Next.js `<Image>` with priority loading for hero banners.
   - Audit GPU composite layers and optimize background blur filters for 60/120 FPS performance on mobile devices.
