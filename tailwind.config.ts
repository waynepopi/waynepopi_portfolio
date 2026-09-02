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
				border: 'rgba(255, 255, 255, 0.08)',
				input: 'rgba(255, 255, 255, 0.08)',
				ring: 'rgba(255, 255, 255, 0.2)',
				background: '#090a0f',
				foreground: '#f4f4f5',
				primary: {
					DEFAULT: '#ffffff',
					foreground: '#090a0f'
				},
				secondary: {
					DEFAULT: '#18181b',
					foreground: '#f4f4f5'
				},
				muted: {
					DEFAULT: '#27272a',
					foreground: '#a1a1aa'
				},
				accent: {
					DEFAULT: '#38bdf8',
					foreground: '#090a0f'
				},
				card: {
					DEFAULT: 'rgba(18, 20, 29, 0.6)',
					foreground: '#f4f4f5'
				},
				obsidian: {
					950: '#06070a',
					900: '#090a0f',
					850: '#0e1017',
					800: '#13151f',
					700: '#1c1f2e',
					600: '#282c3f',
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
