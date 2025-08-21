import { Link } from 'react-router-dom';
import { navLinks, contactInfo } from '../utils/data';
import * as LucideIcons from 'lucide-react';

function Footer() {
  const IconComponent = ({ name }) => {
    const Icon = LucideIcons[name];
    return Icon ? <Icon size={24} /> : null;
  };

  return (
    <footer className="bg-primary-900 text-white py-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* About Us */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-primary-200">Tentang Toko Sandal Anak</h3>
          <p className="text-primary-100 text-sm">
            Kami menyediakan sandal anak berkualitas tinggi dengan desain ceria dan nyaman,
            mendukung setiap langkah petualangan si kecil.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-primary-200">Tautan Cepat</h3>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className="text-primary-100 hover:text-primary-300 transition-colors duration-300 text-sm"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info & Social */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-primary-200">Hubungi Kami</h3>
          <ul className="space-y-2 text-primary-100 text-sm">
            <li className="flex items-center gap-2">
              <LucideIcons.Phone size={18} /> {contactInfo.phone}
            </li>
            <li className="flex items-center gap-2">
              <LucideIcons.Mail size={18} /> {contactInfo.email}
            </li>
            <li className="flex items-start gap-2">
              <LucideIcons.MapPin size={18} className="mt-1" /> {contactInfo.address}
            </li>
          </ul>
          <div className="flex space-x-4 mt-6">
            {contactInfo.social.map((social) => (
              <a
                key={social.name}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-100 hover:text-primary-300 transition-colors duration-300"
                aria-label={social.name}
              >
                <IconComponent name={social.icon} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-primary-800 mt-10 pt-6 text-center text-primary-300 text-sm">
        &copy; {new Date().getFullYear()} Toko Sandal Anak Anak. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;