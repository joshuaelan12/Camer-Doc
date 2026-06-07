import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'placehold.co',             pathname: '/**' },
      { protocol: 'https', hostname: 'images.unsplash.com',      pathname: '/**' },
      { protocol: 'https', hostname: 'picsum.photos',            pathname: '/**' },
      { protocol: 'https', hostname: 'mediclinic.scene7.com',    pathname: '/**' },
      { protocol: 'https', hostname: 'www.shutterstock.com',     pathname: '/**' },
      { protocol: 'https', hostname: 'www.languageline.com',     pathname: '/**' },
      { protocol: 'https', hostname: 'media.licdn.com',          pathname: '/**' },
      { protocol: 'https', hostname: 'img.magnific.com',         pathname: '/**' },
      { protocol: 'https', hostname: 'i.pinimg.com',             pathname: '/**' },
      { protocol: 'https', hostname: 'thumbs.dreamstime.com',    pathname: '/**' },
      { protocol: 'https', hostname: 'images.peopleimages.com',  pathname: '/**' },
      { protocol: 'https', hostname: 't4.ftcdn.net',             pathname: '/**' },
      { protocol: 'https', hostname: 'kodexolabs.com',           pathname: '/**' },
      { protocol: 'https', hostname: 'thehealthcareinsights.com',pathname: '/**' },
      { protocol: 'https', hostname: 'assets.medpagetoday.net',  pathname: '/**' },
      { protocol: 'https', hostname: 'www.usnews.com',           pathname: '/**' },
    ],
  },
};

export default nextConfig;
