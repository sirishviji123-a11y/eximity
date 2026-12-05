# Project memory

## Product intent & audience

- Premium single-page marketing website for a fictional logistics company, "TransLink Logistics".
- Audience: B2B customers (e-commerce, manufacturing, retail, automotive, pharma, F&B, construction).
- Core user tasks: learn about services, track a shipment, request a quote, contact the company.

## Brand personality & voice

- Professional, trustworthy, established — inspired by DHL/Maersk/FedEx but original branding.
- Copy is professional logistics-specific content, not lorem ipsum.
- Orange (#FF9A23) signals action and highlights; dark navy conveys authority.

## Visual design & UX direction

- **Palette:** Orange `#FF9A23` (primary accent, buttons, highlights, icons), dark navy `#101D2C` (headings, nav, footer), white `#FFFFFF`, light grey `#F5F6F8` (section backgrounds).
- **Typography:** Manrope (imported in CSS, moved to top of stylesheet to avoid import-order warnings).
- **Aesthetic:** Bold graphic visual system with SVG illustrations and grid/glow textures instead of photos (Pexels was unavailable at build time). Navy gradient hero with grid texture and orange glow; custom-drawn truck/warehouse illustration in About.
- **Layout:** Fully responsive desktop/tablet/mobile; sticky nav with hamburger on mobile; clean spacing, subtle entrance animations via scroll-triggered reveals, animated stat counters.
- **Interactions:** Hover effects on cards/buttons, loading and error states on forms, smooth scroll to sections (no router — navigation uses scroll-to-section callbacks).
- **Components:** Reusable service cards, industry cards, feature grids, forms with validation.
- **Imagery:** Currently graphic/SVG; real logistics photography intended to be swapped in later.

## Decisions, constraints & rationale

- **Stack:** Vite + React + TypeScript + Tailwind CSS + Lucide React icons. No UI-theme/icon packages beyond defaults.
- **Path alias:** `@/` → `src/` for imports.
- **No react-router installed:** Hero tracking and nav links use shared callbacks that scroll to target sections rather than route changes.
- **Database backend active:** Sample shipments, quote requests, and contact messages persisted. Tracking interface structured so a real tracking API can replace sample data without UI changes.
- **Sample tracking IDs:** `TLX-2024-88412`, `TLX-2024-90251`, `TLX-2024-77310`. Unknown IDs show friendly not-found message.
- **Forms:** Quote and contact forms validate required fields + email format, save to DB, show success confirmations and error states.
- **Sections built:** Nav, Hero (headline + tracking search), About (overview/mission/vision/why-choose + animated stats), Services (8 cards), Industries (7 cards), Why Choose Us (6 features), Shipment Tracking (status/origin/destination/dates/location/timeline), Quote Form, Contact, Footer.

## Open questions & assumptions

- Real logistics photography to replace SVG/graphic visuals once photo service is available.
- Real tracking API integration to replace sample shipment data.
- Real contact info, social media links, and Google Maps embed currently placeholders.
- Company name "TransLink Logistics" is assumed/fictional — confirm or rename.
- Single-page architecture assumed sufficient; multi-page routing not yet needed.