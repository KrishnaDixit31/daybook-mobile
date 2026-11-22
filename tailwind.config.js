/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: "#0F0E0C",
        surface: "#1A1814",
        "surface-2": "#24211B",
        line: "#332F26",
        bar: "#6B6454",
        ink: "#F4EFE6",
        muted: "#A39B8B",
        accent: "#F2B544",
        "on-accent": "#1A1305",
        sage: "#8FD3B6",
        lavender: "#B7A6F5",
      },
      fontFamily: {
        sans: ["DMSans_400Regular"],
        "sans-medium": ["DMSans_500Medium"],
        "sans-semibold": ["DMSans_600SemiBold"],
        serif: ["Fraunces_400Regular"],
        "serif-italic": ["Fraunces_400Regular_Italic"],
        mono: ["JetBrainsMono_400Regular"],
        "mono-medium": ["JetBrainsMono_500Medium"],
      },
    },
  },
  plugins: [],
};
