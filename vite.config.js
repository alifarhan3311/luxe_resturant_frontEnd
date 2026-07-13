import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:5000",
        changeOrigin: true,
      },
      "/uploads": {
        target: "http://localhost:5000",
        changeOrigin: true,
      },
    },
  },

  build: {
    // Raise chunk size warning limit — framer-motion is large but expected
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          // Split vendor chunks for better caching
          "react-vendor":   ["react", "react-dom", "react-router-dom"],
          "motion-vendor":  ["framer-motion"],
          "icons-vendor":   ["react-icons"],
          "stripe-vendor":  ["@stripe/stripe-js", "@stripe/react-stripe-js"],
        },
      },
    },
  },

  // Optimise dependency pre-bundling
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "framer-motion",
      "react-router-dom",
      "axios",
      "react-hot-toast",
    ],
  },
});
