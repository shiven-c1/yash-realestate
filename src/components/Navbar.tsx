import { Link } from "react-router-dom";
import React from "react";
import logoImage from "@/assets/log.png";

const Navbar = () => {
  const [open, setOpen] = React.useState(false);
  const navRef = React.useRef<HTMLElement | null>(null);
  const [navHeight, setNavHeight] = React.useState(64);

  React.useEffect(() => {
    function update() {
      const h = navRef.current ? navRef.current.offsetHeight : 64;
      setNavHeight(h);
    }
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  // Close menu on outside click
  React.useEffect(() => {
    if (!open) return;
    function handle(e) {
      if (document.getElementById('mobile-menu') && !document.getElementById('mobile-menu').contains(e.target) && !document.getElementById('mobile-hamburger').contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, [open]);

  // Handle mobile nav clicks: close menu then smooth-scroll to section (account for sticky nav)
  const handleMobileNav = (e, id) => {
    e.preventDefault();
    setOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    // Wait a bit for menu to close/overlay to hide, then scroll
    setTimeout(() => {
      const navEl = document.querySelector('nav');
      const navH = navEl ? (navEl as HTMLElement).offsetHeight : 0;
      const top = el.getBoundingClientRect().top + window.scrollY - navH - 8;
      window.scrollTo({ top, behavior: 'smooth' });
    }, 80);
  };

  // Desktop nav smooth scroll (doesn't close anything)
  const handleNav = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const navEl = document.querySelector('nav');
    const navH = navEl ? (navEl as HTMLElement).offsetHeight : 0;
    const top = el.getBoundingClientRect().top + window.scrollY - navH - 8;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const NavLink = ({ to, children }) => (
    <Link
      to={to}
      className="block px-4 py-2 text-sm text-muted-foreground hover:text-accent"
    >
      {children}
    </Link>
  );

  return (
  <nav ref={navRef} className={`backdrop-blur sticky top-0 z-50 border-b ${open ? 'bg-gray-900' : 'bg-gray-900/95'}`}>
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3">
          <img src={logoImage} alt="Padam Property Planner Logo" className="w-14 h-14 rounded-md object-cover" />
          <span className="font-bold text-lg">
            <span className="text-white">Padam</span> <span className="text-accent">Property Planner</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center space-x-6">
          <a href="#properties" onClick={(e) => handleNav(e, 'properties')} className="text-sm text-white hover:text-accent">Properties</a>
          <a href="#about" onClick={(e) => handleNav(e, 'about')} className="text-sm text-white hover:text-accent">About Us</a>
          <a href="#contact" onClick={(e) => handleNav(e, 'contact')} className="text-sm text-white hover:text-accent">Contact</a>
        </div>

        {/* Mobile hamburger */}
        <button
          aria-label="Toggle menu"
          id="mobile-hamburger"
          className="md:hidden p-2 rounded focus:outline-none text-white"
          onClick={() => setOpen((v) => !v)}
        >
          <div className="w-6 h-6 relative">
            <span className={`block absolute left-0 w-6 h-0.5 bg-current transform transition duration-200 ${open ? 'rotate-45 top-2.5' : 'top-1'}`} />
            <span className={`block absolute left-0 w-6 h-0.5 bg-current transition duration-200 ${open ? 'opacity-0' : 'top-2.5'}`} />
            <span className={`block absolute left-0 w-6 h-0.5 bg-current transform transition duration-200 ${open ? '-rotate-45 top-2.5' : 'top-4'}`} />
          </div>
        </button>
      </div>

      {/* Mobile dropdown panel (simple, conventional) */}
      {open && (
        <div id="mobile-menu" className="fixed left-0 w-full md:hidden" style={{ top: navHeight, zIndex: 60 }}>
          <div className="bg-gray-900 shadow-md border-t border-gray-800">
            <div className="container mx-auto px-4 py-4">
              <div className="flex items-center justify-between">
                <div />
              </div>
              <nav className="mt-3 flex flex-col space-y-3">
                <a href="#properties" onClick={(e) => handleMobileNav(e, 'properties')} className="block px-2 py-2 text-lg text-white">Properties</a>
                <a href="#about" onClick={(e) => handleMobileNav(e, 'about')} className="block px-2 py-2 text-lg text-white">About Us</a>
                <a href="#contact" onClick={(e) => handleMobileNav(e, 'contact')} className="block px-2 py-2 text-lg text-white">Contact</a>
              </nav>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
