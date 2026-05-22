# 🎨 Animation & Style Guide

## Available Animation Classes

### Entrance Animations

#### `.slide-in-left`
- **Effect**: Slides in from left with fade
- **Duration**: 0.6s
- **Easing**: cubic-bezier(0.34, 1.56, 0.64, 1)
- **Use Case**: Hero elements, section content
```jsx
<span className="slide-in-left">Content slides in from left</span>
```

#### `.slide-in-right`
- **Effect**: Slides in from right with fade
- **Duration**: 0.6s
- **Easing**: cubic-bezier(0.34, 1.56, 0.64, 1)
- **Use Case**: Alternating hero elements
```jsx
<p className="slide-in-right">Content slides in from right</p>
```

#### `.scale-in`
- **Effect**: Scales up from 90% with fade
- **Duration**: 0.5s
- **Easing**: cubic-bezier(0.34, 1.56, 0.64, 1)
- **Use Case**: Button groups, badges, highlights
```jsx
<span className="scale-in">Scales up smoothly</span>
```

#### `.rotate-fade`
- **Effect**: Rotates -10deg and scales to 95% on entrance
- **Duration**: 0.7s
- **Easing**: cubic-bezier(0.34, 1.56, 0.64, 1)
- **Use Case**: Important CTAs, featured elements
```jsx
<h1 className="rotate-fade">Headline rotates in</h1>
```

### Continuous Animations

#### `.float`
- **Effect**: Smooth vertical floating motion
- **Duration**: 3s
- **Easing**: ease-in-out infinite
- **Use Case**: Background elements, accent shapes
```jsx
<div className="float">Floats up and down smoothly</div>
```

#### `.glow-pulse`
- **Effect**: Pulsing glow box-shadow
- **Duration**: 3s
- **Easing**: ease-in-out infinite
- **Use Case**: Primary CTA buttons, important elements
```jsx
<button className="glow-pulse">Highlighted button</button>
```

#### `.gradient-shift`
- **Effect**: Animated gradient background shift
- **Duration**: 6s
- **Loop**: Infinite
- **Use Case**: Hero backgrounds, section backgrounds
```jsx
<section className="gradient-shift">Section with moving gradient</section>
```

#### `.shimmer`
- **Effect**: Shimmer/shine animation across element
- **Duration**: 2s
- **Loop**: Infinite
- **Use Case**: Skeleton loaders, loading states
```jsx
<div className="shimmer">Loading...</div>
```

### Existing Classes Enhanced

#### `.reveal`
- **Effect**: Slide up with fade on intersection (scroll-triggered)
- **Duration**: 0.55s
- **Trigger**: When element enters viewport
- **Customizable**: Add `delay` prop for stagger effect
```jsx
<Reveal delay={100}>Content fades in on scroll</Reveal>
```

#### `.card-lift`
- **Effect**: Lifts up on hover with enhanced shadow
- **Hover State**: translateY(-6px), enhanced shadow
- **Transition**: 0.3s
- **Use Case**: Service cards, team cards, testimonials
```jsx
<div className="card-lift">Lifts on hover</div>
```

#### `.scroll-indicator`
- **Effect**: Bouncing animation to indicate scrolling
- **Duration**: 1.8s
- **Loop**: Infinite
- **Use Case**: Hero bottom indicators
```jsx
<div className="scroll-indicator">↓</div>
```

## Color Classes

### Text Colors
- `.text-navy` - Navy blue (#0B2545)
- `.text-teal` - Teal (#0D9488)
- `.text-gold` - Gold (#B8934A)
- `.text-mid` - Mid gray text
- `.text-muted-soft` - Soft gray text

### Background Colors
- `.bg-navy` - Navy background
- `.bg-teal` - Teal background
- `.bg-teal-light` - Light teal background
- `.bg-soft` - Soft light background
- `.bg-surface` - Surface white

## Button Styles

### Primary CTA Buttons
```jsx
<button className="btn-primary">Primary Button</button>
<button className="btn-teal">Teal Button</button>
<button className="btn-gold">Gold Button</button>
```

**Hover Effects**:
- Translate up 2px
- Enhanced glow shadow
- Color shift to darker shade

### Outline Buttons
```jsx
<button className="btn-outline">Outline Teal</button>
<button className="btn-outline-white">Outline White</button>
```

**Hover Effects**:
- Background fills with color
- Text color inverts
- Translate up 2px

### Special Buttons
```jsx
<button className="btn-ghost">Ghost Button</button>
<button className="btn-whatsapp">WhatsApp Button</button>
```

## Combining Animations

### Example: Hero Content with Staggered Entrance
```jsx
<h1 className="rotate-fade" style={{ animationDelay: "0.2s" }}>
  Main Title
</h1>
<p className="slide-in-right" style={{ animationDelay: "0.4s" }}>
  Subtitle
</p>
<button className="btn-teal glow-pulse scale-in" style={{ animationDelay: "0.6s" }}>
  Call to Action
</button>
```

### Example: Floating Background Elements
```jsx
<div className="float" style={{ animationDelay: "0s" }}>Element 1</div>
<div className="float" style={{ animationDelay: "2s" }}>Element 2</div>
```

## Performance Considerations

- All animations use `will-change` or hardware acceleration
- Animations use `transform` and `opacity` for best performance
- Reduced motion preferences are respected
- Mobile animations are optimized for battery life

## Browser Support

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome/Edge 90+ | ✅ Full | All animations supported |
| Firefox 88+ | ✅ Full | All animations supported |
| Safari 14+ | ✅ Full | All animations supported |
| Mobile Chrome | ✅ Full | Optimized performance |
| Mobile Safari | ✅ Full | Optimized performance |

## Accessibility

- All animations respect `prefers-reduced-motion` media query
- Animations do not affect functionality
- Content remains readable during animation
- Interactive elements remain accessible

---

**Created**: May 15, 2026
**Application**: ASMC - Al Ain Specialized Medical Center
