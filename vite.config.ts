import { existsSync, readFileSync } from 'node:fs'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// Mode uji (npm run dev:uji): isi .env.uji harus menang atas variabel terminal.
// VS Code bisa menyuntikkan .env (server utama) ke terminal, dan Vite mendahulukan variabel
// terminal, sehingga server uji diam-diam tersambung ke server utama. Di sini isi .env.uji
// dipaksa dipakai; bila filenya tidak ada, server menolak menyala.
function paksaEnvUji() {
  const berkas = '.env.uji'
  if (!existsSync(berkas)) throw new Error(`${berkas} tidak ditemukan. Mode uji tidak boleh jatuh ke server utama.`)
  for (const baris of readFileSync(berkas, 'utf8').split(/\r?\n/)) {
    const m = /^\s*(VITE_[A-Z0-9_]+)\s*=\s*(.*?)\s*$/.exec(baris)
    if (m) process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2')
  }
}

export default defineConfig(({ mode }) => {
  if (mode === 'uji') paksaEnvUji()
  return {
    base: './',
    plugins: [react()],
    test: { environment: 'node' },
  }
})
