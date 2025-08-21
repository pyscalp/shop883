import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ShoppingCart } from 'lucide-react';
import { navLinks } from '../utils/data';
import Button from './Button';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-display text-primary-600 font-bold">
          Toko Sandal Anak
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-gray-700 hover:text-primary-600 transition-colors duration-300 ${
                  isActive ? 'nav-link-active' : ''
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <Button variant="primary" className="ml-4">
            <ShoppingCart size={20} className="inline-block mr-2" /> Belanja
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <Button variant="ghost" onClick={toggleMenu} className="p-2">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg py-4 absolute w-full z-40">
          <ul className="flex flex-col items-center space-y-4">
            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `block text-lg text-gray-700 hover:text-primary-600 transition-colors duration-300 ${
                      isActive ? 'nav-link-active' : ''
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
            <li>
              <Button variant="primary" className="mt-2">
                <ShoppingCart size={20} className="inline-block mr-2" /> Belanja
              </Button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;