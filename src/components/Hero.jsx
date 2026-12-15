
import ErnestImage from '../assets/Ernest.jpg'

const Hero = () => (
  <section
    className="relative min-h-[70vh] flex items-center justify-center overflow-hidden"
    id="about"
  >
    {/* Background Effects */}
    <div
      className="absolute inset-0"
      style={{
        background:
          'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(74,144,217,0.12) 0%, transparent 70%)',
      }}
    />

    <div
      className="absolute inset-0 opacity-5"
      style={{
        backgroundImage:
          'linear-gradient(rgba(74,144,217,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(74,144,217,0.3) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }}
    />

    <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 pt-24 sm:pt-28 pb-16 w-full">
      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-12 items-center">

        {/* Left Side: Text Content */}
        <div className="text-left">

          <p className="animate-fade-up delay-100 text-xs sm:text-sm font-medium tracking-[1.5px] sm:tracking-[2px] uppercase text-blue-500 mb-5">
            SOFTWARE ENGINEER · FOUNDER · PROBLEM SOLVER
          </p>

          <h1 className="animate-fade-up delay-200 font-display text-4xl sm:text-5xl text-white mb-6 leading-snug">
            Ernest Nkansah Kyei
          </h1>

          {/* Professional Title */}
          <p className="text-xl sm:text-2xl text-[#14a39d] font-medium mb-6">
            Founder &amp; CEO, NexaLab Technologies Limited
          </p>

          {/* Professional Introduction */}
          <p className="animate-fade-up delay-300 text-white/60 leading-relaxed mb-5 font-light">
            I'm a Full Stack Software Engineer with a Bachelor's degree in
            Software Development and a passion for building practical,
            reliable, and scalable technology solutions. I specialise in
            developing modern web applications that connect intuitive
            user experiences with powerful backend systems.
          </p>

          <p className="animate-fade-up delay-300 text-white/60 leading-relaxed mb-5 font-light">
            My technical experience includes React, Next.js, TypeScript,
            Node.js, NestJS, PostgreSQL, and MongoDB. I work across the
            software development lifecycle, from understanding requirements
            and designing system architecture to developing APIs,
            implementing authentication, integrating external services,
            testing, and deployment.
          </p>

          <p className="animate-fade-up delay-300 text-white/60 leading-relaxed mb-8 font-light">
            Through NexaLab Technologies, I also lead the development of
            digital solutions for businesses, schools, and organisations.
            My goal is to use technology to simplify complex processes,
            improve operational efficiency, and create software products
            that address real-world challenges.
          </p>

          {/* Professional Highlights */}
          <div className="animate-fade-up delay-300 flex flex-wrap gap-x-6 gap-y-3 mb-10 text-sm text-white/50 font-light">
            <span>Full Stack Development</span>
            <span>•</span>
            <span>Backend Engineering</span>
            <span>•</span>
            <span>Software Architecture</span>
            <span>•</span>
            <span>IT Solutions</span>
          </div>

          {/* Action Buttons */}
          <div className="animate-fade-up delay-400 flex items-center gap-4 flex-wrap">
            <a
              href="#projects"
              className="px-6 py-3 rounded-full bg-blue-600 text-white font-medium shadow-lg shadow-blue-600/30 hover:bg-blue-500 transition-all duration-300"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="px-6 py-3 rounded-full border border-white/20 text-white font-medium hover:bg-white/10 transition-all duration-300"
            >
              Contact Me
            </a>
          </div>

        </div>

        {/* Right Side: Profile Image */}
        <div className="animate-fade-up delay-300 flex justify-center lg:justify-end">
          <div className="w-full max-w-[380px] aspect-square rounded-full overflow-hidden bg-white border-2 border-[#2f5a1c] shadow-[0_0_80px_rgba(34,197,94,0.25)]">
            <img
              src={ErnestImage}
              alt="Ernest Nkansah Kyei - Full Stack Software Engineer and Founder of NexaLab Technologies"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

      </div>
    </div>
  </section>
)

export default Hero
