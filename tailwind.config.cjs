// tailwind.config.cjs
/** @type {import('tailwindcss').Config} */
const defaultTheme = require("tailwindcss/defaultTheme");

module.exports = {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        homer: {
          pink: "#FDF2F8", // Fondo rosado suave extraído de la imagen
          dark: "#2D2D2D", // Para el footer y texto principal
        },
      },
      fontFamily: {
        // Usamos fuentes clásicas y elegantes disponibles en Google Fonts
        title: ["'Playfair Display'", ...defaultTheme.fontFamily.serif],
        body: ["'Lora'", ...defaultTheme.fontFamily.serif],
        data: ["'Fira Code'", ...defaultTheme.fontFamily.mono], // Para precios y códigos de producto
      },
    },
  },
  plugins: [],
};
