const Testimonials = () => (
  <section id="testimonials" className="py-20 px-4 bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
    <h2 className="text-4xl font-bold text-center mb-12">Testimonials</h2>
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded shadow">
        <p>"Great landing page, very responsive and professional!"</p>
        <p className="mt-2 font-bold">– Client A</p>
      </div>
      <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded shadow">
        <p>"Delivered exactly what we needed for our project. Highly recommended."</p>
        <p className="mt-2 font-bold">– Client B</p>
      </div>
    </div>
  </section>
);

export default Testimonials;