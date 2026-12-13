import NexaLabLogo from '../assets/nexalab-logo.svg'

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 py-5"
    style={{ background: 'linear-gradient(to bottom, rgba(4,13,26,0.95), transparent)', backdropFilter: 'blur(8px)' }}>
    {/* Same width and padding as the Hero, so both edges line up */}
    <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full flex items-center justify-between">
      <a href="#about" aria-label="NexaLab Technologies home">
        <img src={NexaLabLogo} alt="NexaLab Technologies" className="h-12 w-auto" />
      </a>
      <div className="hidden md:flex items-center gap-8">
        {['About','Skills','Projects','Education','Contact'].map(s => (
          <a key={s} href={`#${s.toLowerCase()}`} className="nav-link">{s}</a>
        ))}
      </div>
      <a href="mailto:kyeiernest86@email.com"
        className="text-xs tracking-widest uppercase px-5 py-2.5 border border-accent/40 text-accent hover:bg-accent hover:text-white transition-all duration-300 rounded-sm">
        Contact
      </a>
    </div>
  </nav>
)
export default Navbar