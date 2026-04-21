export default function Features() {
  const features = [
    {
      title: "Headless Architecture",
      description: "Decouple content from presentation with our powerful headless CMS",
      icon: "🏗️"
    },
    {
      title: "Real-time API",
      description: "Lightning-fast GraphQL and REST APIs for your content",
      icon: "⚡"
    },
    {
      title: "Role-based Access",
      description: "Granular permissions and user roles for content management",
      icon: "🔐"
    },
    {
      title: "Search & Pagination",
      description: "Built-in full-text search with advanced filtering options",
      icon: "🔍"
    }
  ];

  return (
    <section id="features" className="bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
          Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="bg-white p-6 rounded-lg shadow-sm">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
