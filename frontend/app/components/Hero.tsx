export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Headless CMS with Next.js & Strapi
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Build powerful, scalable web applications with our modern headless CMS platform
        </p>
        <div className="flex gap-4 justify-center">
          <button className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
            Get Started
          </button>
          <button className="px-8 py-3 border border-gray-300 text-gray-900 rounded-lg hover:bg-gray-50 font-medium">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
