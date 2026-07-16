/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#132238",
        tide: "#1c56f5",
        ember: "#ff6b2c",
        sun: "#ffd34d",
        mist: "#eef4ff",
        pine: "#0f8a5f"
      },
      boxShadow: {
        float: "0 18px 60px rgba(19, 34, 56, 0.12)"
      },
      fontFamily: {
        sans: ["Noto Sans Thai", "Sarabun", "Avenir Next", "Segoe UI", "sans-serif"]
      },
      backgroundImage: {
        "hero-mesh":
          "radial-gradient(circle at top left, rgba(255, 211, 77, 0.55), transparent 28%), radial-gradient(circle at top right, rgba(28, 86, 245, 0.18), transparent 30%), linear-gradient(135deg, #fff8eb 0%, #ffffff 44%, #edf5ff 100%)"
      }
    }
  },
  plugins: []
};
