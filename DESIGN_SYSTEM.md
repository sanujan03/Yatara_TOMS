# YATARA - Design System & Styling Guide

## 📐 Overview

The Yatara design system is built on **modern glassmorphism** principles with a **dark theme** featuring emerald green accents. It emphasizes transparency, depth, and sophisticated UI patterns suitable for a premium travel booking platform.

---

## 🎨 Color System

### Primary Colors
```css
Accent Green:       #10B981 (Used for interactive elements, borders, glows)
Accent Green 50%:   rgba(16, 185, 129, 0.5)
Accent Green 25%:   rgba(16, 185, 129, 0.25)
Accent Green 12%:   rgba(16, 185, 129, 0.12)
```

### Background Colors
```css
Dark Navy (Main):   #020617 (Page background, text default)
Dark Teal (Sidebar):#052E2B (Secondary surfaces)
Card Teal:          #064E3B (Glass surface cards)
```

### Text Colors
```css
Text Primary:       #E6F4F1 (Main text color - Light Cyan)
Text Secondary:     rgba(230, 244, 241, 0.7) (Muted text)
Text Muted:         rgba(230, 244, 241, 0.5) (Very faint text)
Text Disabled:      rgba(230, 244, 241, 0.3) (Disabled state)
```

### Semantic Colors
```css
Success:            #10B981 (Green - Confirmations, success states)
Danger:             #EF4444 (Red - Errors, destructive actions)
Warning:            #F59E0B (Amber - Warnings)
Info:               #3B82F6 (Blue - Informational)
```

### Color Usage Examples
```html
<!-- Primary button (accent color) -->
<button class="bg-[#064E3B]/70 border border-[#10B981]/50">Book Now</button>

<!-- Border with accent -->
<div class="border border-[#10B981]/25">Content</div>

<!-- Glass effect card -->
<div class="bg-[#064E3B]/50 backdrop-blur-lg">Card</div>

<!-- Text variants -->
<p class="text-[#E6F4F1]">Primary text</p>
<p class="text-[#E6F4F1]/70">Secondary text</p>
<p class="text-[#E6F4F1]/50">Muted text</p>
```

---

## 🔤 Typography

### Font Families

#### Body Text
```css
Font:       "Manrope"
Weights:    400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold), 800 (Extrabold)
Usage:      All body text, UI labels, descriptions
Fallback:   "Segoe UI", "Helvetica Neue", sans-serif
```

#### Display Text (Headings)
```css
Font:       "Playfair Display"
Weights:    500 (Medium), 600 (Semibold), 700 (Bold)
Usage:      Page titles, section headings, hero text
Fallback:   "Times New Roman", serif
```

### Font Sizes & Line Heights
```css
h1 (Page Title):        2.25rem (36px)  | line-height: 1.2
h2 (Section Title):     1.875rem (30px) | line-height: 1.3
h3 (Subsection):        1.5rem (24px)   | line-height: 1.4
h4 (Card Title):        1.25rem (20px)  | line-height: 1.4
Large Text:             1.125rem (18px) | line-height: 1.5
Base Text:              1rem (16px)     | line-height: 1.5
Small Text:             0.875rem (14px) | line-height: 1.5
Caption:                0.75rem (12px)  | line-height: 1.4
```

### Font Weight Usage
```css
400 (Regular):  Body copy, paragraphs, descriptions
500 (Medium):   Form labels, captions, secondary headings
600 (Semibold): Button text, important labels, highlights
700 (Bold):     Section headings, emphasis
800 (Extrabold):Page titles, hero text (rare)
```

### Typography Examples
```jsx
// Page Heading (Playfair Display, Bold)
<h1 className="font-display text-4xl font-bold">Welcome to Yatara</h1>

// Section Heading (Playfair Display, Semibold)
<h2 className="font-display text-3xl font-semibold">Available Packages</h2>

// Body Text (Manrope, Regular)
<p className="text-base font-normal">Explore Sri Lanka's beautiful destinations</p>

// Button Text (Manrope, Medium)
<button className="font-medium">Book Your Trip</button>

// Small Label (Manrope, Medium)
<label className="text-sm font-medium">Email Address</label>
```

---

## 🎨 Component Styling

### Glass Surface (`.glass-surface`)
Modern frosted glass effect for cards and containers.

```css
.glass-surface {
  border-radius:      20px;
  border:             1px solid rgba(16, 185, 129, 0.22);
  background:         rgba(6, 78, 59, 0.5);
  backdrop-filter:    blur(14px);
  box-shadow:         0 12px 38px rgba(16, 185, 129, 0.14),
                      inset 0 1px 0 rgba(230, 244, 241, 0.08);
}
```

**Usage:**
```jsx
<Card className="glass-surface">
  <h3>Card Title</h3>
  <p>Card content with glass effect</p>
</Card>
```

**Visual Effect:**
- Slight transparency of background
- Blur effect creating depth
- Green-tinted shadow for cohesion
- Inset highlight for 3D effect
- Border provides subtle definition

### Glass Sidebar (`.glass-sidebar`)
Enhanced glass effect for sidebars with stronger visibility.

```css
.glass-sidebar {
  border-radius:      20px;
  border:             1px solid rgba(16, 185, 129, 0.28);
  background:         rgba(5, 46, 43, 0.68);
  backdrop-filter:    blur(16px);
  box-shadow:         0 12px 34px rgba(16, 185, 129, 0.2);
}
```

**Differences from `.glass-surface`:**
- Darker background (0.68 vs 0.5 opacity)
- Stronger green border (0.28 vs 0.22)
- Stronger shadow (0.2 vs 0.14)
- Thicker blur (16px vs 14px)

### Buttons

#### Primary Button
```css
/* .glass-surface variant */
border:           1px solid rgba(16, 185, 129, 0.5)
background:       rgba(6, 78, 59, 0.7)
color:            #E6F4F1
box-shadow:       0 0 22px rgba(16, 185, 129, 0.25)
hover:
  background:     rgba(6, 78, 59, 0.9)
focus:            ring-2 ring-[#10B981] ring-offset-2
transition:       220ms ease
```

#### Secondary Button
```css
border:           1px solid rgba(16, 185, 129, 0.4)
background:       rgba(5, 46, 43, 0.75)
color:            #E6F4F1
hover:
  background:     rgba(5, 46, 43, 0.95)
focus:            ring-2 ring-[#10B981] ring-offset-2
```

#### Outline Button
```css
border:           1px solid rgba(16, 185, 129, 0.45)
background:       transparent
color:            #E6F4F1
hover:
  background:     rgba(16, 185, 129, 0.12)
focus:            ring-2 ring-[#10B981] ring-offset-2
```

#### Danger Button
```css
background:       #EF4444
color:            white
hover:
  background:     #DC2626
focus:            ring-2 ring-red-500 ring-offset-2
```

#### Button Sizes
```css
Small (sm):       px-3 py-1.5 text-sm
Medium (md):      px-4 py-2 text-base
Large (lg):       px-6 py-3 text-lg
```

### Input Fields

```css
border:           1px solid rgba(16, 185, 129, 0.25)
background:       rgba(6, 78, 59, 0.3)
color:            #E6F4F1
placeholder:      rgba(230, 244, 241, 0.5)
border-radius:    12px
padding:          0.75rem 1rem
focus:
  border:         rgba(16, 185, 129, 0.5)
  background:     rgba(6, 78, 59, 0.5)
  outline:        none
  box-shadow:     0 0 0 2px rgba(16, 185, 129, 0.2)
disabled:
  opacity:        0.5
  cursor:         not-allowed
```

### Cards

```css
border-radius:    20px
border:           1px solid rgba(16, 185, 129, 0.22)
background:       rgba(6, 78, 59, 0.5)
backdrop-filter:  blur(14px)
padding:          1.5rem (p-6) or 2rem (p-8)
box-shadow:       0 12px 38px rgba(16, 185, 129, 0.14),
                  inset 0 1px 0 rgba(230, 244, 241, 0.08)
```

### Tables

```css
header:
  background:     rgba(6, 78, 59, 0.7)
  border-bottom:  1px solid rgba(16, 185, 129, 0.22)
  font-weight:    600
  padding:        0.75rem 1rem

row:
  border-bottom:  1px solid rgba(16, 185, 129, 0.12)
  padding:        1rem
  hover:
    background:   rgba(16, 185, 129, 0.08)

cell:
  padding:        0.75rem 1rem
```

---

## 🎬 Animation & Transitions

### Reveal Animation (`.reveal`)
Entrance animation for elements with scroll trigger.

```css
.reveal {
  opacity:      0;
  transform:    translateY(22px);
  transition:   opacity 820ms cubic-bezier(0.22, 1, 0.36, 1),
                transform 820ms cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: var(--reveal-delay, 0ms);
}

.reveal-visible {
  opacity:      1;
  transform:    translateY(0);
}
```

**Usage:**
```jsx
<div className="reveal" style={{ '--reveal-delay': '100ms' }}>
  Content appears with smooth upward motion
</div>
```

### Standard Transitions
Applied globally to all interactive elements:

```css
a, button, input, select, textarea, div, section, article {
  transition: background-color 220ms ease,
              border-color 220ms ease,
              color 220ms ease,
              box-shadow 220ms ease,
              transform 220ms ease;
}
```

**Timing Functions:**
- `ease`: Smooth, natural animation (used for most transitions)
- `cubic-bezier(0.22, 1, 0.36, 1)`: Custom curve for reveal animations

### Hover Effects Pattern
```jsx
<button className="
  bg-[#064E3B]/70
  hover:bg-[#064E3B]/90
  hover:shadow-lg
  transition
">
  Hover to see effect
</button>
```

### Loading State
```jsx
{isLoading && (
  <svg className="animate-spin h-4 w-4 text-current">
    <circle className="opacity-25" cx="12" cy="12" r="10" />
    <path className="opacity-75" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
  </svg>
)}
```

---

## 📐 Spacing & Layout

### Spacing Scale
```css
Base Unit: 4px (Tailwind default)

xs: 0.25rem (4px)
sm: 0.5rem  (8px)
md: 1rem    (16px)
lg: 1.5rem  (24px)
xl: 2rem    (32px)
2xl: 2.5rem (40px)
3xl: 3rem   (48px)
```

### Common Spacing Patterns
```css
/* Padding inside containers */
p-4:  1rem (16px)     - Default content padding
p-6:  1.5rem (24px)   - Cards and sections
p-8:  2rem (32px)     - Page sections

/* Margins between elements */
mb-3: 0.75rem (12px)  - Between form elements
mb-4: 1rem (16px)     - Between sections
mb-6: 1.5rem (24px)   - Between major sections

/* Gaps in flexbox */
gap-3: 0.75rem (12px) - Between items in lists
gap-4: 1rem (16px)    - Default grid/flex gap
gap-6: 1.5rem (24px)  - Larger spacing
```

### Responsive Breakpoints
```css
Mobile-first approach:
- Default: Mobile (< 768px)
- md:     Tablet (≥ 768px)
- lg:     Desktop (≥ 1024px)
- xl:     Large desktop (≥ 1280px)
```

**Examples:**
```jsx
<div className="
  p-4              /* Mobile: 1rem padding */
  md:p-8           /* Tablet+: 2rem padding */
  grid-cols-1      /* Mobile: 1 column */
  md:grid-cols-2   /* Tablet+: 2 columns */
  lg:grid-cols-3   /* Desktop+: 3 columns */
">
  Responsive layout
</div>
```

---

## 🔲 Border Radius

### Standard Border Radius
```css
Buttons:    20px (rounded-[20px])
Cards:      20px (rounded-[20px])
Inputs:     12px (rounded-[12px])
Toasts:     12px (rounded-[12px])
Images:     8px  (rounded-lg)
Containers: 20px (rounded-[20px])
```

---

## 👁️ Shadows & Depth

### Shadow Styles
```css
/* Glass Surface Shadow */
box-shadow: 0 12px 38px rgba(16, 185, 129, 0.14),
            inset 0 1px 0 rgba(230, 244, 241, 0.08);

/* Glass Sidebar Shadow */
box-shadow: 0 12px 34px rgba(16, 185, 129, 0.2);

/* Button Glow Shadow */
box-shadow: 0 0 22px rgba(16, 185, 129, 0.25);

/* Hover Shadow Lift */
box-shadow: 0 20px 25px rgba(0, 0, 0, 0.1);

/* Small Shadow */
box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
```

### Depth Layers
```css
Layer 1 (Background):      #020617
Layer 2 (Surface):         rgba(6, 78, 59, 0.5)
Layer 3 (Elevated):        rgba(6, 78, 59, 0.7)
Layer 4 (Modal/Sidebar):   rgba(5, 46, 43, 0.68)
```

---

## 🌈 Theme Colors in Context

### Welcome/Landing Page
```css
Background:  Gradient with radial circles
             radial-gradient(circle at 15% 10%, rgba(16, 185, 129, 0.2), transparent 38%)
             Dark navy with green accents
Text:        Light cyan (#E6F4F1)
Accents:     Emerald green (#10B981)
Cards:       Glass surfaces with light green borders
```

### Dashboard Page
```css
Background:  Dark navy (#020617)
Sidebar:     Glass sidebar with dark teal background
Header:      Glass surface with green border
Stats:       Glass cards with centered content
Charts:      Accent green (#10B981) for data visualization
Buttons:     Primary green variant
```

### Forms & Inputs
```css
Background:  Dark transparent with border
Border:      Subtle green with varying opacity
Focus State: Stronger green border + glow
Text:        Light cyan for contrast
Labels:      Medium weight, light cyan
Errors:      Red text below input
Success:     Green checkmark
```

---

## 💻 Code Examples

### Complete Card Component
```jsx
<div className="glass-surface rounded-[20px] p-6">
  <h3 className="font-display text-2xl font-semibold mb-4">
    Booking Details
  </h3>
  <div className="space-y-4">
    <div>
      <label className="text-sm font-medium text-[#E6F4F1]/70">
        Destination
      </label>
      <input
        type="text"
        className="mt-2 w-full rounded-[12px] border border-[#10B981]/25 bg-[#064E3B]/30 px-4 py-2 text-[#E6F4F1] placeholder-[#E6F4F1]/50 focus:border-[#10B981]/50 focus:outline-none"
        placeholder="Enter destination"
      />
    </div>
    <button className="w-full rounded-[20px] border border-[#10B981]/50 bg-[#064E3B]/70 px-4 py-2 font-medium text-[#E6F4F1] transition hover:bg-[#064E3B]/90">
      Continue
    </button>
  </div>
</div>
```

### Complete Button Component with Variants
```jsx
/* Primary */
<button className="rounded-[20px] border border-[#10B981]/50 bg-[#064E3B]/70 px-4 py-2 font-medium text-[#E6F4F1] shadow-[0_0_22px_rgba(16,185,129,0.25)] transition hover:bg-[#064E3B]/90">
  Book Now
</button>

/* Secondary */
<button className="rounded-[20px] border border-[#10B981]/40 bg-[#052E2B]/75 px-4 py-2 font-medium text-[#E6F4F1] transition hover:bg-[#052E2B]/95">
  Learn More
</button>

/* Outline */
<button className="rounded-[20px] border border-[#10B981]/45 px-4 py-2 font-medium text-[#E6F4F1] transition hover:bg-[#10B981]/12">
  Cancel
</button>

/* Danger */
<button className="rounded-[20px] bg-red-600 px-4 py-2 font-medium text-white transition hover:bg-red-700">
  Delete
</button>
```

### Responsive Grid Layout
```jsx
<div className="grid gap-4 md:gap-6 md:grid-cols-2 lg:grid-cols-3">
  {items.map((item) => (
    <div key={item.id} className="glass-surface rounded-[20px] p-6">
      <h3 className="font-display text-lg font-semibold">{item.title}</h3>
      <p className="mt-2 text-[#E6F4F1]/70">{item.description}</p>
    </div>
  ))}
</div>
```

---

## 📱 Responsive Design Guidelines

### Mobile (Default)
- Full width with 1rem padding
- Single column layouts
- Stacked elements
- Larger touch targets (44px minimum)
- Simplified navigation

### Tablet (md: 768px+)
- 2-column grids
- Sidebar navigation
- Reduced padding (1.5rem)
- Optimized spacing

### Desktop (lg: 1024px+)
- 3+ column grids
- Full featured layouts
- Standard padding (2rem)
- Maximum content width consideration

---

## ✨ Glassmorphism Guidelines

### Principles
1. **Transparency**: Background shows through (0.3-0.7 opacity)
2. **Blur**: Creates depth (12-16px blur)
3. **Borders**: Subtle, semi-transparent (0.2-0.5 opacity)
4. **Shadows**: Colored shadows for cohesion
5. **Layering**: Clear hierarchy through depth

### Do's & Don'ts
```
✅ DO use glass effect on cards
✅ DO use colored shadows matching theme
✅ DO maintain contrast for readability
❌ DON'T over-blur (16px max)
❌ DON'T make borders too opaque
❌ DON'T sacrifice readability for effect
```

---

## 🎯 Accessibility Considerations

### Color Contrast
- Text on background: Minimum 4.5:1 ratio
- Green accent text on dark: Sufficient contrast
- Disabled states: 3:1 minimum

### Focus States
- All interactive elements have visible focus rings
- Focus ring color: Accent green (#10B981)
- Focus ring offset: 2px

### Semantic HTML
- Use proper heading hierarchy (h1-h6)
- Use button elements for actions
- Use labels for form inputs
- Provide alt text for images

### Motion
- Transitions are smooth (220ms-820ms)
- No rapid flashing (< 3 times/second)
- Respect prefers-reduced-motion (future implementation)

---

## 📋 Design Checklist

When creating new components or pages:

- [ ] Colors from palette (no random colors)
- [ ] Typography follows hierarchy
- [ ] Spacing uses 4px scale
- [ ] Border radius consistent (20px for containers, 12px for inputs)
- [ ] Glass effect properly applied
- [ ] Shadows add depth, not clutter
- [ ] Responsive from mobile to desktop
- [ ] Focus states visible
- [ ] Loading states handled
- [ ] Error states styled
- [ ] Transitions smooth and purposeful
- [ ] Accessibility standards met

---

**Last Updated:** April 30, 2026  
**Design System Version:** 1.0  

This guide ensures consistency across the Yatara platform and provides developers with clear specifications for implementation.
