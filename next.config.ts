import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  experimental: {
    // No pongas `serverActions: true` si no lo soporta
    // Podés agregar otras cosas acá si corresponde
  },
  images: {
    domains: ['localhost'],
  },
};

export default nextConfig;
