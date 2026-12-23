/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        night: "#030805",
        forest: "#06231B",
        lime: "#B5F93E",
        surface: "#F7F9F6",
        ink: "#0B0F0C",
        muted: "#6B7280",
        line: "#D5DDD3",
        disabled: "#DDE6DB",
        danger: "#D92D20",
      },
      fontFamily: {
        manrope: ["Manrope_400Regular"],
        "manrope-medium": ["Manrope_500Medium"],
        "manrope-semibold": ["Manrope_600SemiBold"],
        "manrope-bold": ["Manrope_700Bold"],
      },
    },
  },
  plugins: [],
};