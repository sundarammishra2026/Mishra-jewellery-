function ContactBanner() {
  return (
    <section className="relative h-[400px] flex items-center justify-center bg-gradient-to-r from-gray-900 to-gray-700">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-6">
        <p className="uppercase tracking-[6px] text-amber-400 text-sm font-semibold">
          Contact Us
        </p>

        <h1 className="text-5xl md:text-6xl font-bold mt-4">
          Get In Touch
        </h1>

        <p className="max-w-2xl mx-auto mt-6 text-gray-200 text-lg leading-relaxed">
          We'd love to hear from you. Whether you have a question about our
          jewellery collections, custom designs, or your order, our team is
          ready to help.
        </p>

        <div className="mt-8 text-sm text-gray-300">
          Home <span className="mx-2">/</span> Contact
        </div>
      </div>
    </section>
  );
}

export default ContactBanner;