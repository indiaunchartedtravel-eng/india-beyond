/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  async redirects() {
    return [
      // Legacy information architecture and page aliases.
      { source: "/regions/rajasthan", destination: "/destinations/rajasthan", permanent: true },
      { source: "/journeys", destination: "/tours", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/activity", destination: "/experiences", permanent: true },
      { source: "/blogs", destination: "/blog", permanent: true },
      { source: "/blogs/:slug", destination: "/blog/:slug", permanent: true },
      // Legacy package URLs mapped to their closest current equivalents.
      { source: "/2-nights-3-days-golden-city-jaisalmer-tour-package", destination: "/tours/jaisalmer-desert-discovery-3-days", permanent: true },
      { source: "/rajasthan-wildlife-tour-package-6-days-5-nights", destination: "/tours/rajasthan-wildlife-trail-6-days", permanent: true },
      { source: "/goa-7-days-yoga-wellness-retreat", destination: "/goa-wellness-retreats/beach-yoga-holiday-goa", permanent: true },
      { source: "/pages/:slug", destination: "/:slug", permanent: true },
      // Preserve the closest matching destination for legacy wellness URLs.
      { source: "/wellness/programmes/yoga-ayurveda-holiday", destination: "/goa-wellness-retreats/yoga-ayurveda-holiday-goa", permanent: true },
      { source: "/wellness/programmes/ayurveda-rejuvenation-holiday", destination: "/goa-wellness-retreats/ayurveda-rejuvenation-goa", permanent: true },
      { source: "/wellness/programmes/panchakarma-detox-7-days", destination: "/goa-wellness-retreats/7-day-panchakarma-goa", permanent: true },
      { source: "/wellness/programmes/panchakarma-14-days", destination: "/goa-wellness-retreats/14-day-panchakarma-goa", permanent: true },
      { source: "/wellness/programmes/goa-yoga-wellness-retreat-7-days", destination: "/goa-wellness-retreats/beach-yoga-holiday-goa", permanent: true },
      { source: "/wellness/destinations/:slug", destination: "/destinations/:slug", permanent: true },
      { source: "/wellness/host-a-retreat", destination: "/host-a-retreat", permanent: true },
      { source: "/wellness/enquire", destination: "/contact", permanent: true },
      { source: "/wellness/india", destination: "/goa-wellness-retreats", permanent: true },
      { source: "/wellness", destination: "/goa-wellness-retreats", permanent: true },
      { source: "/wellness/:path*", destination: "/goa-wellness-retreats", permanent: true },
      { source: "/golden-triangle-wildlife-tour-8-days-7-nights", destination: "/tours/golden-triangle-wildlife-tour-8-days", permanent: true },
      { source: "/golden-triangle-tour-with-khajuraho-varanasi-10-days-9-nights", destination: "/tours/golden-triangle-khajuraho-varanasi-10-days", permanent: true }
    ];
  }
};
export default nextConfig;
