import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: '/lijfwijs', destination: '/lijfwijs/index.html' },
    ];
  },
  async redirects() {
    return [
      {
        source: '/energetische-geinstherapie',
        destination: '/aanbod',
        permanent: true,
      },
      {
        source: '/tarieven-voor-de-behandelingen',
        destination: '/aanbod',
        permanent: true,
      },
      {
        source: '/rust-ruimte-vertrouwen',
        destination: '/',
        permanent: false,
      },
      {
        source: '/startpagina',
        destination: '/',
        permanent: true,
      },
      {
        source: '/diensten',
        destination: '/aanbod',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
