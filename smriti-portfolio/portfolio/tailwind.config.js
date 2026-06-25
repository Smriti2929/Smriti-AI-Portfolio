/** @type {import('tailwindcss').Config} */
// Note: This project uses Tailwind CSS v4 which is configured via src/index.css.
// This file is included for tooling compatibility. The @tailwindcss/vite plugin
// handles all configuration automatically.
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {} },
  plugins: [],
};
