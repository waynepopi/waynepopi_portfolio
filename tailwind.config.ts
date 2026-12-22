import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			fontFamily: {
				'sans': ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
				'mono': ['JetBrains Mono', 'Menlo', 'Monaco', 'Courier New', 'monospace'],
			},
			colors: {
				border: 'rgba(194, 94, 78, 0.15)',
				input: 'rgba(194, 94, 78, 0.1)',
				ring: 'rgba(194, 94, 78, 0.25)',
				background: '#f8f5f0',
				foreground: '#1c1917',
				primary: {
					DEFAULT: '#1c1917',
					foreground: '#f8f5f0'
				},
				secondary: {
					DEFAULT: '#fefbf5',
					foreground: '#1c1917'
				},
				muted: {
					DEFAULT: '#d6cbb8',
					foreground: '#5d534a'
				},
				accent: {
					DEFAULT: '#c25e4e',
					foreground: '#f8f5f0'
				},
				card: {
					DEFAULT: 'rgba(255, 250, 242, 0.8)',
					foreground: '#1c1917'
				},
				obsidian: {
					950: '#f8f5f0',
					900: '#fefbf5',
					850: '#fff9f3',
					800: '#fef5e9',
					700: '#fcf2e6',
					600: '#faf1dc',
				},
				terracotta: {
					DEFAULT: '#c25e4e',
					50: '#fdf8f6',
					100: '#f9ebe8',
					200: '#f3dcd6',
					300: '#e5b4a7',
					400: '#d08c7d',
					500: '#c25e4e',
					600: '#a14a3e',
					700: '#803f32',
					800: '#60342d',
					900: '#4a2b25',
				}
			},
			borderRadius: {
				lg: '0.75rem',
				md: '0.5rem',
				sm: '0.375rem'
			},
			keyframes: {
				'accordion-down': {
					from: { height: '0' },
					to: { height: 'var(--radix-accordion-content-height)' }
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: '0' }
				},
				'shimmer': {
					'0%': { backgroundPosition: '200% 0' },
					'100%': { backgroundPosition: '-200% 0' }
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'shimmer': 'shimmer 8s ease-in-out infinite',
			}
		}
	},
	plugins: [tailwindcssAnimate],
} satisfies Config;