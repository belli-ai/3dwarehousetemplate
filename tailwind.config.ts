import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Belli.ai Brand Colors - Exact match
        'belli-orange': {
          50: '#FFF3E0',
          100: '#FFE0B2',
          200: '#FFCC80',
          300: '#FFB74D',
          400: '#FFA726',
          500: '#FF6B35',  // Main Belli orange (matching their UI)
          600: '#FF5722',
          700: '#F4511E',
          800: '#EF6C00',
          900: '#E65100',
        },
        'belli-red': {
          500: '#FF5722',  // Accent orange-red from Belli
          600: '#F4511E',
          700: '#E64A19',
        },
        'belli-black': {
          DEFAULT: '#0A0A0A',  // Pure black from Belli.ai
          light: '#1A1A1A',
          lighter: '#2A2A2A',
        },
        // ANA Brand Colors (keeping as secondary)
        'ana-blue': '#3B82F6',
        'ana-blue-dark': '#2563EB',
        'ana-navy': '#1E3A8A',
        'ana-yellow': '#F59E0B',
        
        // Semantic colors matching design system
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        mono: ['ui-monospace', 'monospace'],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [],
};

export default config;
