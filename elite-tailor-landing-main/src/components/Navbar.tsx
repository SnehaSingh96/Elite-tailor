import { useState, useEffect } from 'react';
import { Menu, X, User, ShoppingBag, Home, ArrowLeft } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-hot-toast';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { getTotalItems } = useCart();
  const cartItemCount = getTotalItems();
  const { currentUser } = useAuth();
  const isAuthenticated = !!currentUser;

  // Check if we're on the homepage
  const isHomePage = location.pathname === '/';

  // Check if we're on a page that needs dark text
  const isDarkTextPage = ['/dashboard', '/all-collections', '/login', '/signup', '/cart', '/checkout'].includes(location.pathname);

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  const handleMakeClothesClick = () => {
    if (currentUser) {
      navigate('/measurements');
    } else {
      toast.error('Please login to access measurements form');
      navigate('/login');
    }
  };

  // Function to handle Collections link click
  const handleCollectionsClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    
    // If we're on the home page, scroll to the gallery section
    if (location.pathname === '/') {
      const gallerySection = document.getElementById('gallery');
      if (gallerySection) {
        gallerySection.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // If we're on another page, navigate to home and then scroll to gallery
      navigate('/#gallery');
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled || isDarkTextPage ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'}`}>
      <div className="container-fluid flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {/* Navigation buttons - Back and Home - Conditionally Rendered */}
          {!isHomePage && ( // Only show if NOT on homepage
            <div className="flex items-center space-x-2 mr-3">
              <button
                onClick={handleBack}
                className={`flex items-center justify-center w-10 h-10 ${isScrolled || isDarkTextPage ? 'text-elite-accent hover:bg-gray-100' : 'text-white hover:bg-white/10'} hover:text-elite-accent/80 transition-colors rounded-full`}
                aria-label="Go back"
              >
                <ArrowLeft size={24} />
              </button>
              <button
                onClick={() => navigate('/')}
                className={`flex items-center justify-center w-10 h-10 ${isScrolled || isDarkTextPage ? 'text-elite-accent hover:bg-gray-100' : 'text-white hover:bg-white/10'} hover:text-elite-accent/80 transition-colors rounded-full`}
                aria-label="Go to home page"
              >
                <Home size={24} />
              </button>
            </div>
          )}
          
          {/* Adjust margin if buttons are hidden on homepage */}
          <a href="/" className={`text-2xl font-serif font-bold ${isHomePage ? 'ml-0' : 'ml-0' } ${isScrolled || isDarkTextPage ? 'text-elite-dark' : 'text-white'}`}>ELITE TAILOR</a>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center space-x-8">
          {!isDarkTextPage && (
            <>
              <a href="#services" className={`relative px-2 py-1 transition-all duration-300 after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-elite-accent after:left-0 after:bottom-0 after:transition-all after:duration-300 hover:after:w-full ${isScrolled || isDarkTextPage ? 'text-elite-dark' : 'text-white'}`}>Services</a>
              <a href="#about" className={`relative px-2 py-1 transition-all duration-300 after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-elite-accent after:left-0 after:bottom-0 after:transition-all after:duration-300 hover:after:w-full ${isScrolled || isDarkTextPage ? 'text-elite-dark' : 'text-white'}`}>About</a>
              <a 
                href="#gallery" 
                className={`relative px-2 py-1 transition-all duration-300 after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-elite-accent after:left-0 after:bottom-0 after:transition-all after:duration-300 hover:after:w-full ${isScrolled || isDarkTextPage ? 'text-elite-dark' : 'text-white'}`}
                onClick={handleCollectionsClick}
              >
                Collections
              </a>
              <a href="#testimonials" className={`relative px-2 py-1 transition-all duration-300 after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-elite-accent after:left-0 after:bottom-0 after:transition-all after:duration-300 hover:after:w-full ${isScrolled || isDarkTextPage ? 'text-elite-dark' : 'text-white'}`}>Testimonials</a>
            </>
          )}
          
          {/* User Account and Cart */}
          <div className="border-l border-gray-300 pl-4 flex items-center space-x-3">
            <Link to="/login" className={`flex items-center hover:text-elite-accent transition-colors ${isScrolled || isDarkTextPage ? 'text-elite-dark' : 'text-white'}`}>
              <User size={24} />
            </Link>
            <Link to="/cart" className={`flex items-center hover:text-elite-accent transition-colors relative ${isScrolled || isDarkTextPage ? 'text-elite-dark' : 'text-white'}`}>
              <ShoppingBag size={24} />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-elite-accent text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </Link>
            <button
              onClick={handleMakeClothesClick}
              className="bg-elite-accent text-white px-4 py-2 rounded-md hover:bg-elite-accent/90 transition-colors"
            >
              Make Your Clothes Stitched
            </button>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center space-x-3">
          <Link to="/login" className={`${isScrolled || isDarkTextPage ? 'text-elite-dark' : 'text-white'}`}>
            <User size={20} />
          </Link>
          <Link to="/cart" className={`relative ${isScrolled || isDarkTextPage ? 'text-elite-dark' : 'text-white'}`}>
            <ShoppingBag size={20} />
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-elite-accent text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                {cartItemCount}
              </span>
            )}
          </Link>
          <button 
            className={`${isScrolled || isDarkTextPage ? 'text-elite-dark' : 'text-white'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white absolute top-full left-0 w-full border-t border-gray-100 animate-fade-in">
          <div className="container-fluid py-4 flex flex-col space-y-4">
            {/* Conditionally render Back/Home in Mobile Menu */}
            {!isHomePage && (
              <div className="flex items-center space-x-4 py-2">
                <button
                  onClick={handleBack}
                  className="flex items-center text-elite-dark hover:text-elite-accent transition-colors"
                  aria-label="Go back"
                >
                  <ArrowLeft size={20} className="mr-2" />
                  <span>Back</span>
                </button>
                <button
                  onClick={() => navigate('/')}
                  className="flex items-center text-elite-dark hover:text-elite-accent transition-colors"
                  aria-label="Go to home page"
                >
                  <Home size={20} className="mr-2" />
                  <span>Home</span>
                </button>
              </div>
            )}
            
            {!isDarkTextPage && (
              <>
                <a 
                  href="#services" 
                  className="py-2 text-elite-dark hover:text-elite-accent transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Services
                </a>
                <a 
                  href="#about" 
                  className="py-2 text-elite-dark hover:text-elite-accent transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  About
                </a>
                <a 
                  href="#gallery" 
                  className="py-2 text-elite-dark hover:text-elite-accent transition-colors"
                  onClick={(e) => {
                    handleCollectionsClick(e);
                    setIsMobileMenuOpen(false);
                  }}
                >
                  Collections
                </a>
                <a 
                  href="#testimonials" 
                  className="py-2 text-elite-dark hover:text-elite-accent transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Testimonials
                </a>
                <button
                  onClick={handleMakeClothesClick}
                  className="bg-elite-accent text-white px-4 py-2 rounded-md hover:bg-elite-accent/90 transition-colors w-full text-left"
                >
                  Make Your Clothes Stitched
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
