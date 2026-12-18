# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Parents before and after birth, with equal weight on both: pregnant mums and their partners following the pregnancy week by week, and new parents in the first year (newborn care, feeding, postnatal recovery). Based in Singapore.

## Product Purpose
A mobile app for Beloved Bumps, a midwife-led pregnancy and early-parenting care provider. It shows parents what matters this week, walks them through the whole journey from early pregnancy to the first birthday, lets them book courses, classes, appointments and packages, and connects them with midwives.

This repository is a clickable visual-design prototype (published on GitHub Pages as "Beloved Bumps Visuals") for a client design review: the Beloved Bumps team compares Option 1 and Option 2 and picks a direction.

## Operating Context
Viewed by the client on desktop (a phone frame centred on the page) and on their own phones (the frame fills the screen). Option 1 is the existing playful direction; Option 2 is the alternative being built.

## Capabilities and Constraints
- Static HTML, Tailwind via CDN, GSAP; no build step. Hosted on GitHub Pages from `main`.
- Screens: Home (this week's box and week picker), week cards, Journey, Booking (My bookings, Explore offerings), Library (placeholder), "How can we help?" drawer, "Message a midwife" WhatsApp sheet.
- The WhatsApp number is not yet supplied. Prices marked "S$ ___" are unknown.
- Commit and push only with the user's explicit go-ahead.

## Brand Commitments
- Name: Beloved Bumps. Font: Work Sans. Brand icon: green looping "b" cord on a purple rounded square (`favicon.svg`, from the client's Figma file).
- Client colour rules (binding, from client feedback):
  - Purple is the primary colour, especially for CTAs.
  - Buttercream for backgrounds, balanced with white.
  - White for most cards; buttercream is the furthest card fills go.
  - Green sparingly, as a signal or accent (underline, outline, selected state). Never the main CTA colour, never large card fills.
  - Wine/burgundy occasionally, mainly for backgrounds or darker sections; the brand must not feel burgundy-led.
- Client feedback on Option 1: it reads too much like Duolingo, too playful. Option 2 must feel more mature.
- Midwives are not named individually in the UI.

## Evidence on Hand
Photos in `assets/photos/`: mum-to-be.jpg, couple.jpg, package-continuity.jpg, newborn-flower.png, newborn-small.png, mum-heart.png, midwives.png. These are stand-ins; the user will supply the real photo set later. No testimonials, ratings or statistics exist; do not invent them.

## Product Principles
- Calm reassurance over gamification: parents should feel looked after by midwives, not entertained.
- One clear next step per screen.
- Safety information (warning signs, urgent care) stays prominent and plainly worded.
- Before and after birth carry equal weight.
