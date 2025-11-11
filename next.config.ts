import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  experimental: {
    // This allows all cross-origin requests in development.
    // In a production environment, you would want to be more specific.
    allowedDevOrigins: ['*'],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/blue-light-exposure-calculator',
        destination: '/screen-time-sleep-impact-calculator',
        permanent: true,
      },
      {
        source: '/sleep-chronotype-quiz-calculator',
        destination: '/circadian-rhythm-calculator',
        permanent: true,
      },
    ]
  },
};

export default nextConfig;
