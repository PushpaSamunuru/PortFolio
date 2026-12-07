/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/PUSHPA_SAMUNURU.pdf',
        destination: '/documents/resume.pdf',
        permanent: true,
      },
      {
        source: '/Pushpa_Resume.pdf',
        destination: '/documents/resume.pdf',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
