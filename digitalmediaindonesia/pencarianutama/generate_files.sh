#!/bin/bash

# Generate CSS files
for i in {1..10}; do
cat > assets/css/file$i.css << EOF
/**
 * Digital Media Indonesia - Stylesheet $i
 * Elegant & Luxury Design System
 * Version: 1.0.0
 */

/* ============================================
   ROOT VARIABLES - THEME CONFIGURATION
   ============================================ */
:root {
    --color-primary: #1a1a2e;
    --color-secondary: #16213e;
    --color-accent: #e94560;
    --color-gold: #d4af37;
    --color-silver: #c0c0c0;
    --color-platinum: #e5e4e2;
    --color-white: #ffffff;
    --color-black: #000000;
    --color-gray-100: #f8f9fa;
    --color-gray-200: #e9ecef;
    --color-gray-300: #dee2e6;
    --color-gray-400: #ced4da;
    --color-gray-500: #adb5bd;
    --color-gray-600: #6c757d;
    --color-gray-700: #495057;
    --color-gray-800: #343a40;
    --color-gray-900: #212529;
    
    --gradient-primary: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
    --gradient-gold: linear-gradient(135deg, #d4af37 0%, #f4e5b2 100%);
    --gradient-luxury: linear-gradient(135deg, #1a1a2e 0%, #d4af37 50%, #16213e 100%);
    
    --font-primary: 'Playfair Display', Georgia, serif;
    --font-secondary: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    --font-mono: 'Fira Code', monospace;
    
    --spacing-xs: 0.25rem;
    --spacing-sm: 0.5rem;
    --spacing-md: 1rem;
    --spacing-lg: 1.5rem;
    --spacing-xl: 2rem;
    --spacing-2xl: 3rem;
    --spacing-3xl: 4rem;
    
    --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
    --shadow-md: 0 4px 6px rgba(0,0,0,0.1);
    --shadow-lg: 0 10px 15px rgba(0,0,0,0.1);
    --shadow-xl: 0 20px 25px rgba(0,0,0,0.15);
    --shadow-2xl: 0 25px 50px rgba(0,0,0,0.25);
    
    --radius-sm: 4px;
    --radius-md: 8px;
    --radius-lg: 12px;
    --radius-xl: 16px;
    --radius-full: 9999px;
    
    --transition-fast: 150ms ease;
    --transition-base: 300ms ease;
    --transition-slow: 500ms ease;
}

/* ============================================
   BASE STYLES
   ============================================ */
*, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

html {
    font-size: 16px;
    scroll-behavior: smooth;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
}

body {
    font-family: var(--font-secondary);
    background-color: var(--color-gray-100);
    color: var(--color-gray-900);
    line-height: 1.6;
    overflow-x: hidden;
}

/* ============================================
   TYPOGRAPHY
   ============================================ */
h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-primary);
    font-weight: 700;
    line-height: 1.2;
    margin-bottom: var(--spacing-md);
}

h1 { font-size: 3.5rem; }
h2 { font-size: 2.5rem; }
h3 { font-size: 2rem; }
h4 { font-size: 1.5rem; }
h5 { font-size: 1.25rem; }
h6 { font-size: 1rem; }

p {
    margin-bottom: var(--spacing-md);
}

a {
    color: var(--color-accent);
    text-decoration: none;
    transition: color var(--transition-fast);
}

a:hover {
    color: var(--color-gold);
}

/* ============================================
   COMPONENTS - FILE $i SPECIFIC
   ============================================ */
.luxury-card-$i {
    background: var(--color-white);
    border-radius: var(--radius-xl);
    padding: var(--spacing-2xl);
    box-shadow: var(--shadow-lg);
    transition: transform var(--transition-base), box-shadow var(--transition-base);
    border: 1px solid var(--color-gray-200);
}

.luxury-card-$i:hover {
    transform: translateY(-8px);
    box-shadow: var(--shadow-2xl);
    border-color: var(--color-gold);
}

.luxury-card-$i__header {
    display: flex;
    align-items: center;
    gap: var(--spacing-md);
    margin-bottom: var(--spacing-lg);
}

.luxury-card-$i__icon {
    width: 48px;
    height: 48px;
    background: var(--gradient-gold);
    border-radius: var(--radius-md);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-primary);
}

.luxury-card-$i__title {
    font-size: 1.25rem;
    color: var(--color-primary);
    margin: 0;
}

.luxury-card-$i__content {
    color: var(--color-gray-600);
    line-height: 1.8;
}

.luxury-card-$i__footer {
    margin-top: var(--spacing-xl);
    padding-top: var(--spacing-lg);
    border-top: 1px solid var(--color-gray-200);
    display: flex;
    justify-content: space-between;
    align-items: center;
}

/* ============================================
   ANIMATIONS
   ============================================ */
@keyframes fadeIn$i {
    from { opacity: 0; }
    to { opacity: 1; }
}

@keyframes slideUp$i {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes pulse$i {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
}

.animate-fadein-$i {
    animation: fadeIn$i 0.6s ease forwards;
}

.animate-slideup-$i {
    animation: slideUp$i 0.6s ease forwards;
}

.animate-pulse-$i {
    animation: pulse$i 2s infinite;
}

/* ============================================
   RESPONSIVE DESIGN
   ============================================ */
@media (max-width: 768px) {
    .luxury-card-$i {
        padding: var(--spacing-lg);
    }
    
    h1 { font-size: 2.5rem; }
    h2 { font-size: 2rem; }
    h3 { font-size: 1.5rem; }
}

@media (max-width: 480px) {
    .luxury-card-$i {
        padding: var(--spacing-md);
    }
    
    h1 { font-size: 2rem; }
    h2 { font-size: 1.5rem; }
}

/* ============================================
   PRINT STYLES
   ============================================ */
@media print {
    .luxury-card-$i {
        box-shadow: none;
        border: 1px solid #000;
    }
}
EOF
done

echo "CSS files created: 10"
