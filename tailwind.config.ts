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
        // Cor principal de destaque
        brand: {
          light: '#818cf8',
          DEFAULT: '#6366f1',
          dark: '#4f46e5',
        },
        // Cores de fundo
        surface: {
          light: '#27272a', // Para os cards
          DEFAULT: '#18181b',
          dark: '#09090b', // Para o fundo da página
        }
      }
    },
  },
  plugins: [],
};
export default config;
