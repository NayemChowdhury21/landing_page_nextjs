const Contact = () => (
  <section id="contact" className="py-20 px-4 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white">
    <h2 className="text-4xl font-bold text-center mb-8">Contact Me</h2>
    <form className="max-w-2xl mx-auto flex flex-col gap-4">
      <input type="text" placeholder="Your Name" className="p-3 rounded border dark:bg-gray-700"/>
      <input type="email" placeholder="Your Email" className="p-3 rounded border dark:bg-gray-700"/>
      <textarea placeholder="Your Message" rows={5} className="p-3 rounded border dark:bg-gray-700"/>
      <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md">
        Send Message
      </button>
    </form>
  </section>
);

export default Contact;