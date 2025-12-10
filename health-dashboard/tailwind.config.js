/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#6B8AFE",
        "primary-light": "#E9EEFF",
        "background-light": "#F7F9FC",
        "background-dark": "#102215",
        "text-primary": "#1C2541",
        "text-secondary": "#5A647F",
        "border-color": "#E3E7ED",
        "consult-primary": "#4C6B99",
        "consult-primary-light": "#DFE6F1",
        "dietary-primary": "#4A945F",
        "dietary-background-light": "#F7F9F7",
        "dietary-text-light": "#191C19",
        "dietary-text-light-muted": "#5F615E",
        "dietary-card-light": "#FFFFFF",
        "dietary-progress-bg-light": "#E0E3DF",
        "dietary-border-light": "#E0E3DF",
        "chat-primary": "#82a1e0",
        "chat-background-light": "#f8f9fe",
        "chat-text-light": "#2d3748",
        "chat-text-muted": "#a0aec0",
        "chat-ai-bubble": "#edf2f7",
        "chat-user-bubble": "#82a1e0",
        "chat-input-bg": "#edf2f7",
        "settings-primary": "#8697C4",
        "settings-background": "#F7F9FC",
        "settings-text-primary": "#1C1C1E",
        "settings-text-secondary": "#6A7380",
        "settings-surface": "#FFFFFF",
        "settings-border-color": "#E5E7EB",
      },
      fontFamily: {
        "display": ["Lexend", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
    },
  },
  plugins: [],
}
