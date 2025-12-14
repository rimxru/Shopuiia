import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { categories } from '../data/products';
import { cartStorage } from '../utils/storage';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setCartCount(cartStorage.getCount());
    
    // Listen for cart updates
    const handleStorageChange = () => {
      setCartCount(cartStorage.getCount());
    };
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('cartUpdate', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('cartUpdate', handleStorageChange);
    };
  }, [location]);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setActiveCategory(null);
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container container">
        {/* Logo */}
        <Link to="/" className="logo" onClick={closeMobileMenu}>
          <span className="logo-icon">🐱</span>
          <span className="logo-text">
            <span className="text-gradient">MEOW</span> TECH
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="nav-desktop">
          <ul className="nav-list">
            {categories.map(category => (
              <li 
                key={category.id}
                className="nav-item"
                onMouseEnter={() => setActiveCategory(category.id)}
                onMouseLeave={() => setActiveCategory(null)}
              >
                <Link to={`/products/${category.id}`} className="nav-link">
                  <span className="nav-icon">{category.icon}</span>
                  {category.name}
                </Link>
                
                {/* Mega Menu */}
                {activeCategory === category.id && (
                  <div className="mega-menu">
                    <div className="mega-menu-content">
                      <div className="mega-menu-section">
                        <h4>หมวดหมู่</h4>
                        <ul>
                          <li>
                            <Link to={`/products/${category.id}`} onClick={() => setActiveCategory(null)}>
                              ดูทั้งหมด
                            </Link>
                          </li>
                        </ul>
                      </div>
                      <div className="mega-menu-featured">
                        <h4>สินค้าแนะนำ</h4>
                        <p className="text-muted text-sm">ดูสินค้าใหม่ล่าสุดและขายดี</p>
                      </div>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Section */}
        <div className="header-right">
          {/* Search */}
          <Link to="/search" className="header-icon-btn" title="ค้นหา">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/>
              <path d="M21 21l-4.35-4.35"/>
            </svg>
          </Link>

          {/* User */}
          <Link to="/auth" className="header-icon-btn" title="บัญชีผู้ใช้">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </Link>

          {/* Cart */}
          <Link to="/cart" className="header-icon-btn cart-btn" title="ตะกร้าสินค้า">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1"/>
              <circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </Link>

          {/* Mobile Menu Toggle */}
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="เมนู"
          >
            <span className={`hamburger ${isMobileMenuOpen ? 'open' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <nav className="mobile-nav">
          {categories.map(category => (
            <Link 
              key={category.id}
              to={`/products/${category.id}`}
              className="mobile-nav-link"
              onClick={closeMobileMenu}
            >
              <span className="nav-icon">{category.icon}</span>
              {category.name}
            </Link>
          ))}
          <div className="mobile-nav-divider"></div>
          <Link to="/auth" className="mobile-nav-link" onClick={closeMobileMenu}>
            👤 เข้าสู่ระบบ
          </Link>
          <Link to="/cart" className="mobile-nav-link" onClick={closeMobileMenu}>
            🛒 ตะกร้า ({cartCount})
          </Link>
        </nav>
      </div>

      <style>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: var(--header-height);
          background: rgba(10, 10, 15, 0.8);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-subtle);
          z-index: 1000;
          transition: var(--transition-normal);
        }

        .header.scrolled {
          background: rgba(10, 10, 15, 0.95);
          box-shadow: var(--shadow-md);
        }

        .header-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 100%;
          gap: var(--space-lg);
        }

        .logo {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .logo:hover {
          color: var(--text-primary);
        }

        .logo-icon {
          font-size: 1.5rem;
        }

        /* Desktop Nav */
        .nav-desktop {
          flex: 1;
          display: flex;
          justify-content: center;
        }

        .nav-list {
          display: flex;
          gap: var(--space-xs);
        }

        .nav-item {
          position: relative;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: var(--space-xs);
          padding: var(--space-sm) var(--space-md);
          color: var(--text-secondary);
          font-weight: 500;
          border-radius: var(--radius-md);
          transition: var(--transition-fast);
        }

        .nav-link:hover {
          color: var(--text-primary);
          background: var(--bg-glass);
        }

        .nav-icon {
          font-size: 1.1rem;
        }

        /* Mega Menu */
        .mega-menu {
          position: absolute;
          top: 100%;
          left: 50%;
          transform: translateX(-50%);
          min-width: 400px;
          padding-top: var(--space-sm);
          animation: fadeIn 0.2s ease;
        }

        .mega-menu-content {
          background: var(--bg-secondary);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          padding: var(--space-lg);
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-lg);
          box-shadow: var(--shadow-lg);
        }

        .mega-menu-section h4,
        .mega-menu-featured h4 {
          font-size: 0.875rem;
          color: var(--accent-primary);
          margin-bottom: var(--space-md);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .mega-menu-section ul {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }

        .mega-menu-section a {
          color: var(--text-secondary);
          font-size: 0.9rem;
          transition: var(--transition-fast);
        }

        .mega-menu-section a:hover {
          color: var(--accent-primary);
          padding-left: var(--space-sm);
        }

        /* Header Right */
        .header-right {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
        }

        .header-icon-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          color: var(--text-secondary);
          border-radius: var(--radius-full);
          transition: var(--transition-fast);
        }

        .header-icon-btn:hover {
          color: var(--accent-primary);
          background: var(--bg-glass);
        }

        .cart-btn {
          position: relative;
        }

        .cart-count {
          position: absolute;
          top: 2px;
          right: 2px;
          min-width: 18px;
          height: 18px;
          padding: 0 5px;
          font-size: 0.7rem;
          font-weight: 600;
          background: var(--accent-gradient);
          color: var(--bg-primary);
          border-radius: var(--radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Mobile Menu Button */
        .mobile-menu-btn {
          display: none;
          width: 40px;
          height: 40px;
          align-items: center;
          justify-content: center;
        }

        .hamburger {
          display: flex;
          flex-direction: column;
          gap: 5px;
          width: 20px;
        }

        .hamburger span {
          display: block;
          height: 2px;
          background: var(--text-primary);
          border-radius: 2px;
          transition: var(--transition-fast);
        }

        .hamburger.open span:nth-child(1) {
          transform: rotate(45deg) translate(5px, 5px);
        }

        .hamburger.open span:nth-child(2) {
          opacity: 0;
        }

        .hamburger.open span:nth-child(3) {
          transform: rotate(-45deg) translate(5px, -5px);
        }

        /* Mobile Menu */
        .mobile-menu {
          display: none;
          position: fixed;
          top: var(--header-height);
          left: 0;
          right: 0;
          bottom: 0;
          background: var(--bg-primary);
          transform: translateX(100%);
          transition: var(--transition-normal);
          overflow-y: auto;
        }

        .mobile-menu.open {
          transform: translateX(0);
        }

        .mobile-nav {
          padding: var(--space-lg);
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }

        .mobile-nav-link {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          padding: var(--space-md);
          color: var(--text-primary);
          font-size: 1.1rem;
          border-radius: var(--radius-md);
          transition: var(--transition-fast);
        }

        .mobile-nav-link:hover {
          background: var(--bg-glass);
          color: var(--accent-primary);
        }

        .mobile-nav-divider {
          height: 1px;
          background: var(--border-subtle);
          margin: var(--space-md) 0;
        }

        @media (max-width: 1024px) {
          .nav-desktop {
            display: none;
          }

          .mobile-menu-btn {
            display: flex;
          }

          .mobile-menu {
            display: block;
          }
        }
      `}</style>
    </header>
  );
}
