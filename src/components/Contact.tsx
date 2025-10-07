import { MessageCircle, Instagram, Linkedin, Facebook } from 'lucide-react';

const socialLinks = [
  {
    icon: Instagram,
    href: 'https://instagram.com/alexandra.sterling.realty',
    label: 'Instagram'
  },
  {
    icon: MessageCircle,
    href: 'https://wa.me/15551234567',
    label: 'WhatsApp'
  },
  {
    icon: Facebook,
    href: 'https://facebook.com/alexandra.sterling.realty',
    label: 'Facebook'
  },
  {
    icon: Linkedin,
    href: 'https://linkedin.com/in/alexandra-sterling',
    label: 'LinkedIn'
  }
];

export function Contact() {
  return (
    <section className="px-6 py-12 relative">
      <h2 className="text-3xl font-semibold text-center mb-8 bg-gradient-to-r from-[#d4af37] via-[#f7e98e] to-[#d4af37] bg-clip-text text-transparent">
        Connect With Me
      </h2>

      {/* Social Media Links */}
      <div className="flex justify-center gap-6 mb-12">
        {socialLinks.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 bg-black/60 backdrop-blur-sm border border-[#d4af37]/30 rounded-full flex items-center justify-center hover:border-[#d4af37]/60 hover:bg-gradient-to-r hover:from-[#d4af37] hover:to-[#f7e98e] hover:text-black hover:scale-110 text-[#d4af37] transition-all duration-300 group"
            title={social.label}
          >
            <social.icon className="w-7 h-7" />
          </a>
        ))}
      </div>

      {/* Footer Text */}
      <div className="text-center text-white/60 text-sm">
        <p>Licensed Real Estate Professional</p>
        <p className="text-[#d4af37]">CA DRE #01234567</p>
      </div>
    </section>
  );
}