const inputClass =
  'w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/35 focus:outline-none focus:border-[#4A90D9] transition-colors'

const Contact = () => {
  return (
    <section className="py-24 px-6 sm:px-8 w-full" id="contact">
      <div className="mx-auto max-w-7xl">
        <div className="section-line">Contact</div>

        <h2 className="font-sans font-bold tracking-tight text-4xl text-white mb-12">
          Let’s engineer your next big idea.
        </h2>

        <form
          action="mailto:kyeiernest86@gmail.com"
          method="post"
          encType="text/plain"
          className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6 rounded-2xl max-w-2xl"
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.07)',
          }}
        >
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-white/70 mb-2"
            >
              Name
            </label>
            <input
              id="name"
              name="Name"
              type="text"
              placeholder="Enter your full name"
              required
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-white/70 mb-2"
            >
              Email
            </label>
            <input
              id="email"
              name="Email"
              type="email"
              placeholder="Enter your email address"
              required
              className={inputClass}
            />
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="subject"
              className="block text-sm font-medium text-white/70 mb-2"
            >
              Subject
            </label>
            <input
              id="subject"
              name="Subject"
              type="text"
              placeholder="What would you like to discuss?"
              required
              className={inputClass}
            />
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="message"
              className="block text-sm font-medium text-white/70 mb-2"
            >
              Message
            </label>
            <textarea
              id="message"
              name="Message"
              rows={5}
              placeholder="Write your message here..."
              required
              className={`${inputClass} resize-y`}
            />
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-full bg-blue-600 text-white text-sm font-medium shadow-lg shadow-blue-600/30 hover:bg-blue-500 transition-all duration-300"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default Contact