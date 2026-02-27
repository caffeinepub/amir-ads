# Amir Ads

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Splash screen with logo, tagline, and fade-in animation that auto-transitions to home
- Home/Hero section with headline, subheadline, and two CTA buttons (Book Free Strategy Call, View Case Studies)
- Services section with 4 vertical cards: Facebook Ads Management, Video Creative Strategy, Conversion Funnel Optimization, Performance Scaling Systems
- Results section with animated counters (500K+ PKR Ad Spend Managed, 100+ Clients Served, 3.8x Average ROAS) and a performance line chart animation
- Case Studies section with expandable cards showing Client Name, Problem, Strategy, Result in before-after style
- Testimonials section with a minimal slider (client image + quote)
- Final CTA section with headline, subtext, and pulsing Schedule Strategy Call button
- Backend: store contact/booking form submissions (name, email, phone, message), store case studies, store testimonials

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Select no special Caffeine components (standard backend only)
2. Generate Motoko backend with data models for:
   - BookingRequest (name, email, phone, message, timestamp)
   - CaseStudy (clientName, problem, strategy, result, roasMultiplier)
   - Testimonial (clientName, clientTitle, quote, imageUrl)
   - Backend query/update functions for all models
3. Build React frontend with:
   - SplashScreen component with fade-in + auto-transition (1.5s)
   - HeroSection with gradient animation, two CTA buttons
   - ServicesSection with 4 animated tap/hover cards and icons
   - ResultsSection with count-up animation and SVG line chart
   - CaseStudiesSection with expandable accordion cards
   - TestimonialsSection with touch-friendly slider
   - CTASection with pulsing button
   - BookingModal for strategy call form
   - Mobile-first layout, max-width 480px centered, clean spacing
