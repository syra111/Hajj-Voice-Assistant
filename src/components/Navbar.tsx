import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bookmark, LogOut, Menu, X } from 'lucide-react';
import useAuthStore from '../store/authStore';
import clsx from 'clsx';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { isAuthenticated, logout } = useAuthStore();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={clsx(
        "fixed w-full z-10 transition-all duration-300",
        isScrolled || isAuthenticated || location.pathname !== "/" 
          ? "bg-white shadow-md py-4" 
          : "bg-transparent py-6"
      )}
    >
      <div className="container-custom flex justify-between items-center">
        <Link to="/" className="flex items-center">
          <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-white mr-3">
            <Bookmark size={20} />
          </div>
          <span className="font-bold text-xl text-primary">Hajj Voice</span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link to="/" className="font-medium text-gray-700 hover:text-primary transition-colors">
            Home
          </Link>
          
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="font-medium text-gray-700 hover:text-primary transition-colors">
                Dashboard
              </Link>
              <Link to="/billing" className="font-medium text-gray-700 hover:text-primary transition-colors">
                Billing
              </Link>
              <Link to="/history" className="font-medium text-gray-700 hover:text-primary transition-colors">
                History
              </Link>
              <button 
                onClick={logout}
                className="flex items-center space-x-1 text-gray-700 hover:text-error transition-colors"
              >
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <Link to="/register" className="btn btn-primary">
              Access Now
            </Link>
          )}
        </nav>

        {/* Mobile menu button */}
        <button 
          className="md:hidden text-gray-700"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-md absolute top-full left-0 w-full animate-fade-in">
          <div className="container-custom py-6 flex flex-col space-y-4">
            <Link 
              to="/" 
              className="font-medium text-gray-700 py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            
            {isAuthenticated ? (
              <>
                <Link 
                  to="/dashboard" 
                  className="font-medium text-gray-700 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                 Dashboard
                </Link>
               <Link 
                 to="/billing" 
                 className="font-medium text-gray-700 py-2"
                 onClick={() => setIsMenuOpen(false)}
               >
                 Billing
               </Link>
                <Link 
                  to="/history" 
                  className="font-medium text-gray-700 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  History
                </Link>
                <button 
                  onClick={() => {
                    logout();
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center space-x-1 text-gray-700 py-2"
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <Link 
                to="/register" 
                className="btn btn-primary self-start"
                onClick={() => setIsMenuOpen(false)}
              >
                Access Now
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;