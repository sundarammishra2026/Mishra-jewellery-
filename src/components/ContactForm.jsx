function ContactForm() {
  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Left Content */}
          <div>
            <p className="uppercase tracking-[4px] text-amber-600 font-semibold">
              Contact Form
            </p>

            <h2 className="text-4xl font-bold text-gray-900 mt-4">
              Send Us A Message
            </h2>

            <p className="mt-6 text-gray-600 leading-8">
              Have a question about our jewellery collections or custom
              designs? Fill out the form and our team will get back to you
              as soon as possible.
            </p>
          </div>

          {/* Form */}
          <form className="bg-white p-8 rounded-xl shadow-lg">

            <div className="grid md:grid-cols-2 gap-6">

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Email
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Phone
                </label>

                <input
                  type="text"
                  placeholder="Enter phone number"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Subject
                </label>

                <input
                  type="text"
                  placeholder="Enter subject"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-amber-500"
                />
              </div>

            </div>

            <div className="mt-6">
              <label className="block text-gray-700 font-medium mb-2">
                Message
              </label>

              <textarea
                rows="6"
                placeholder="Write your message..."
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-amber-500 resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="mt-8 bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-lg transition duration-300"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}

export default ContactForm;