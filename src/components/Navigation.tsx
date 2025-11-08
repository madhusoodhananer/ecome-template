import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { navigationItems } from '@/utils/data';

interface NavigationProps {
  mobile?: boolean;
  onNavigate?: () => void;
}

const Navigation = ({ mobile = false, onNavigate }: NavigationProps) => {
  const location = useLocation();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    if (openDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openDropdown]);

  const handleLinkClick = () => {
    if (onNavigate) {
      onNavigate();
    }
    setOpenDropdown(null);
  };

  if (mobile) {
    return (
      <div className="flex flex-col space-y-4">
        {navigationItems.map((item) => (
          <div key={item.href}>
            {item.children ? (
              <div>
                <button
                  onClick={() =>
                    setOpenDropdown(openDropdown === item.href ? null : item.href)
                  }
                  className="flex items-center justify-between w-full py-2 text-gray-700 hover:text-primary-600 transition-colors"
                >
                  <span className="font-medium">{item.label}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openDropdown === item.href ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openDropdown === item.href && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pl-4 mt-2 space-y-2"
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          to={child.href}
                          onClick={handleLinkClick}
                          className="block py-2 text-sm text-gray-600 hover:text-primary-600 transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                to={item.href}
                onClick={handleLinkClick}
                className={`block py-2 font-medium transition-colors ${
                  location.pathname === item.href
                    ? 'text-primary-600'
                    : 'text-gray-700 hover:text-primary-600'
                }`}
              >
                {item.label}
              </Link>
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <>
      {navigationItems.map((item) => (
        <div key={item.href} ref={dropdownRef} className="relative">
          {item.children ? (
            <div
              onMouseEnter={() => setOpenDropdown(item.href)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                className={`flex items-center space-x-1 py-2 font-medium transition-colors ${
                  location.pathname.startsWith(item.href)
                    ? 'text-primary-600'
                    : 'text-gray-700 hover:text-primary-600'
                }`}
              >
                <span>{item.label}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openDropdown === item.href ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {openDropdown === item.href && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-100 py-2"
                  >
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        to={child.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary-600 transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link
              to={item.href}
              className={`py-2 font-medium transition-colors ${
                location.pathname === item.href
                  ? 'text-primary-600'
                  : 'text-gray-700 hover:text-primary-600'
              }`}
            >
              {item.label}
            </Link>
          )}
        </div>
      ))}
    </>
  );
};

export default Navigation;

