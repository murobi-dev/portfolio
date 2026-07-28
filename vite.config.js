import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Bind to the LAN too, so the mobile layout can be checked on a real phone.
    host: true,
    // Vite rejects any Host header it does not recognise with "Blocked request",
    // which kills every tunnel domain. These cover the free tunnels used when
    // the LAN route is unavailable.
    allowedHosts: ['.trycloudflare.com', '.loca.lt', '.ngrok-free.dev', '.ngrok-free.app'],
  },
})
