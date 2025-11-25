import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  
  build: {
    chunkSizeWarningLimit: 10000, // Increase limit so warning disappears

    rollupOptions: {
      output: {
        manualChunks: {
          // Split heavy libraries
          react: ["react", "react-dom"],
          lottie: ["lottie-web"],
          icons: ["react-icons"],
        },
      },
    },
  },
})
