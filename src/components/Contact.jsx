const Contact = () => {
  const handleSubmit = (event) => {
    event.preventEvent?.()
  }

  return (
    <section className="py-24 px-6 sm:px-8 w-full" id="contact">
      <div className="mx-auto max-w-7xl">
        <div className="section-line">Contact</div>
        <h2 className="font-display text-4xl text-white mb-12">Let's Build Something Great</h2>

        <form
          action="mailto:kyeiernest86@email.com"
          method="post"
          encType="text/plain"
          className="grid grid-cols-1 md:grid-cols-2 gap-6 p-7 sm:p-10 rounded-sm"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
        >
          <div>
            <label htmlFor="website" className="block text-sm text-white/70 mb-3">Website</label>
            <input id="website" name="Website" type="url" placeholder="https://"
              className="w-full px-4 py-3 rounded-sm bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-[#4A90D9] transition-colors" />
          </div>

          <div>
            <label htmlFor="name" className="block text-sm text-white/70 mb-3">Name</label>
            <input id="name" name="Name" type="text" required placeholder="Your name"
              className="w-full px-4 py-3 rounded-sm bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-[#4A90D9] transition-colors" />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm text-white/70 mb-3">Email</label>
            <input id="email" name="Email" type="email" required placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-sm bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-[#4A90D9] transition-colors" />
          </div>

          <div>
            <label htmlFor="subject" className="block text-sm text-white/70 mb-3">Subject</label>
            <input id="subject" name="Subject" type="text" required placeholder="Project inquiry"
              className="w-full px-4 py-3 rounded-sm bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-[#4A90D9] transition-colors" />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="message" className="block text-sm text-white/70 mb-3">Message</label>
            <textarea id="message" name="Message" rows="6" required placeholder="Tell me about your project..."
              className="w-full px-4 py-3 rounded-sm resize-y bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-[#4A90D9] transition-colors" />
          </div>

          <div className="md:col-span-2">
            <button type="submit"
              className="px-6 py-3 rounded-full bg-blue-600 text-white font-medium shadow-lg shadow-blue-600/30 hover:bg-blue-500 transition-all duration-300">
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default Contact
