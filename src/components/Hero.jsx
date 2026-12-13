import ErnestImage from '../assets/Ernest.jpg'

const Hero = () => (
  // Changed min-h-screen to min-h-[70vh] to reduce overall height
  <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden" id="about">
    {/* Background Effects */}
    <div className="absolute inset-0" style={{
      background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(74,144,217,0.12) 0%, transparent 70%)',
    }} />
    <div className="absolute inset-0 opacity-5"
      style={{ backgroundImage: 'linear-gradient(rgba(74,144,217,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(74,144,217,0.3) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

    {/* Reduced py-24 to py-16 to pull content in */}
    <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 py-16 w-full">
      {/* Wider text column so the name fits on one line */}
      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-12 items-center">

        {/* Left Side: Text Content */}
        <div className="text-left">
          <p className="animate-fade-up delay-100 text-xs sm:text-sm font-medium tracking-[2px] uppercase text-blue-500 mb-5">
            Software Engineer · Founder · Problem Solver
          </p>

          <h1 className="animate-fade-up delay-200 font-sans font-bold tracking-tight leading-tight text-white whitespace-nowrap text-[7vw] sm:text-5xl lg:text-[2.6rem] xl:text-5xl mb-5">
            Ernest Nkansah Kyei
          </h1>

          <p className="animate-fade-up delay-300 text-xl sm:text-2xl text-[#14a39d] mb-6">
            Founder &amp; CEO, NexaLab Technologies Limited
          </p>

          <p className="animate-fade-up delay-300 text-lg sm:text-xl text-white/70 max-w-xl leading-relaxed mb-10">
            I am a Full Stack Software Engineer building scalable web applications, from real-time backends to clean, responsive frontends. I enjoy turning ideas into fast, reliable and easy-to-use products that solve real problems.
          </p>

          <div className="animate-fade-up delay-400 flex items-center gap-4 flex-wrap">
            <a href="#projects"
              className="px-6 py-3 rounded-full bg-blue-600 text-white font-medium shadow-lg shadow-blue-600/30 hover:bg-blue-500 transition-all duration-300">
              View Projects
            </a>
          </div>
        </div>

        {/* Right Side: Circular Image with glow */}
        <div className="animate-fade-up delay-300 flex justify-center lg:justify-end">
          {/* Reduced the max-width of the image from 460px to 380px to help with height */}
          <div className="w-full max-w-[380px] aspect-square rounded-full overflow-hidden bg-white border-2 border-[#2f5a1c] shadow-[0_0_80px_rgba(34,197,94,0.25)]">
            <img
              src={ErnestImage}
              alt="Ernest Nkansah Kyei"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

      </div>
    </div>
  </section>
)

export default Hero