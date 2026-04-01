/** @type {import('next').NextConfig} */
const nextConfig = {
  // Força o Next.js a tratar better-sqlite3 como módulo exclusivo do servidor
  experimental: {
    serverComponentsExternalPackages: ['better-sqlite3'],
  },
}

module.exports = nextConfig
