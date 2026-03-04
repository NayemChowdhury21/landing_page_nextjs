const Services = () => (
  <section id="services" className="py-20 px-4 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white">
    <h2 className="text-4xl font-bold text-center mb-12">Services</h2>
    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
      <div className="p-6 bg-white dark:bg-gray-700 rounded shadow hover:shadow-lg transition">
        <h3 className="font-bold text-2xl mb-2">Landing Pages</h3>
        <p>Responsive, high-conversion landing pages for your business.</p>
      </div>
      <div className="p-6 bg-white dark:bg-gray-700 rounded shadow hover:shadow-lg transition">
        <h3 className="font-bold text-2xl mb-2">UI/UX Design</h3>
        <p>Clean and modern user interfaces that engage your audience.</p>
      </div>
      <div className="p-6 bg-white dark:bg-gray-700 rounded shadow hover:shadow-lg transition">
        <h3 className="font-bold text-2xl mb-2"> Grow your Business </h3>
        <p>Strategic solutions to help your business grow and succeed in the digital landscape.</p>
      </div>
    </div>
  </section>
);

export default Services;