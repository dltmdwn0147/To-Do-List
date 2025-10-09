import path from "path" // 1. path 모듈 추가
import { fileURLToPath } from "url"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// ESM 환경에서 __dirname 대체
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export default defineConfig({
  plugins: [react()],
  // 2. resolve.alias 설정 추가
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@assets": path.resolve(__dirname, "./src/assets"),
      "@components": path.resolve(__dirname, "./src/components"),
      "@pages": path.resolve(__dirname, "./src/pages"),
      "@layout" : path.resolve(__dirname, "./src/components/layout"),
      "@common" : path.resolve(__dirname, "./src/components/common"),
      "@ui" : path.resolve(__dirname, "./src/components/ui"),
      "@hooks" : path.resolve(__dirname, "./src/hooks"),
      "@charts" : path.resolve(__dirname, "./src/components/charts"),
    },
  },
})