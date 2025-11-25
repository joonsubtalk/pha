/** @type {import('tailwindcss').Config} */
export default {
  // Merged content paths: your existing content was ./{html,js}, 
  // but React/Vite/Tailwind needs ./src/**/*.{js,ts,jsx,tsx}
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  plugins: [],
}