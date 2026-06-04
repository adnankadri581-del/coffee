import { Coffee, MapPin, Phone, Mail, ArrowUp } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'Collection', href: '#collection' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
];

const legalLinks = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'Cookie Policy', href: '#' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (href: string) => {
    if (href.startsWith('#')) {
      const el = document.querySelector(href);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-coffee-950 pt-16 pb-8">
      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-2 group">
              <Coffee className="w-7 h-7 text-gold-400 group-hover:rotate-12 transition-transform" />
              <span className="font-display text-xl font-bold text-cream-100">
                Velvet<span className="text-gold-400">Brew</span>
              </span>
            </a>
            <p className="font-body text-cream-500/70 mt-4 text-sm leading-relaxed max-w-xs">
              Crafting exceptional coffee experiences since 2011. Every bean is a story, every cup is a masterpiece.
            </p>
            {/* Social */}
            <div className="flex gap-3 mt-6">
              {['Instagram', 'Twitter', 'Facebook', 'YouTube'].map((platform) => (
                <a
                  key={platform}
                  href="#"
                  className="w-10 h-10 rounded-full bg-coffee-900/50 border border-coffee-800/50 text-cream-400 flex items-center justify-center text-xs font-semibold hover:bg-gold-600 hover:border-gold-600 hover:text-white transition-all duration-300"
                  aria-label={platform}
                >
                  {platform[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold text-cream-100 mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    className="font-body text-sm text-cream-500/70 hover:text-gold-400 transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-semibold text-cream-100 mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-400 mt-0.5 flex-shrink-0" />
                <span className="font-body text-sm text-cream-500/70">123 Brew Street, Portland, OR 97201</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span className="font-body text-sm text-cream-500/70">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span className="font-body text-sm text-cream-500/70">hello@velvetbrew.com</span>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-display text-lg font-semibold text-cream-100 mb-4">Legal</h4>
            <ul className="space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-body text-sm text-cream-500/70 hover:text-gold-400 transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <p className="font-body text-xs text-cream-600">
                Open: Mon-Fri 7am-8pm
                <br />
                Sat-Sun 8am-9pm
              </p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-coffee-800/50 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-cream-600">
            &copy; {new Date().getFullYear()} Velvet Brew. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="p-3 rounded-full bg-coffee-900/50 border border-coffee-800/50 text-cream-400 hover:bg-gold-600 hover:border-gold-600 hover:text-white transition-all duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
