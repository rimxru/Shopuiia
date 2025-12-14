import { Link } from 'react-router-dom';
import { categories } from '../data/products';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main container">
        <div className="footer-grid">
          {/* Brand Section */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="logo-icon">🐱</span>
              <span className="logo-text">
                <span className="text-gradient">MEOW</span> TECH
              </span>
            </Link>
            <p className="footer-tagline">
              ศูนย์รวมอุปกรณ์อิเล็กทรอนิกส์ระดับพรีเมียม 
              สินค้าคุณภาพ บริการชั้นนำ
            </p>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="YouTube">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="#0a0a0f"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Categories */}
          <div className="footer-section">
            <h4>หมวดหมู่สินค้า</h4>
            <ul>
              {categories.map(cat => (
                <li key={cat.id}>
                  <Link to={`/products/${cat.id}`}>
                    {cat.icon} {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="footer-section">
            <h4>บริการลูกค้า</h4>
            <ul>
              <li><Link to="/contact">ติดต่อเรา</Link></li>
              <li><Link to="/faq">คำถามที่พบบ่อย</Link></li>
              <li><Link to="/shipping">การจัดส่งสินค้า</Link></li>
              <li><Link to="/returns">นโยบายคืนสินค้า</Link></li>
              <li><Link to="/warranty">การรับประกัน</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-section">
            <h4>ติดต่อเรา</h4>
            <ul className="contact-list">
              <li>
                <span className="contact-icon">📍</span>
                <span>123 ถนน Digital, กรุงเทพฯ 10110</span>
              </li>
              <li>
                <span className="contact-icon">📞</span>
                <span>02-123-4567</span>
              </li>
              <li>
                <span className="contact-icon">✉️</span>
                <span>support@3cgadgethub.com</span>
              </li>
              <li>
                <span className="contact-icon">🕐</span>
                <span>จ-ศ: 9:00 - 18:00</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="newsletter-section">
          <div className="newsletter-content">
            <h4>รับข่าวสารและโปรโมชั่น</h4>
            <p>สมัครรับข่าวสารเพื่อไม่พลาดโปรโมชั่นพิเศษ</p>
          </div>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="กรอกอีเมลของคุณ" 
              className="input"
            />
            <button type="submit" className="btn btn-primary">
              สมัคร
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="container flex-between">
          <p>© 2025 MEOW TECH. All rights reserved.</p>
          <div className="footer-links">
            <Link to="/privacy">นโยบายความเป็นส่วนตัว</Link>
            <Link to="/terms">ข้อกำหนดการใช้งาน</Link>
          </div>
        </div>
      </div>

      <style>{`
        .footer {
          background: var(--bg-secondary);
          border-top: 1px solid var(--border-subtle);
          margin-top: auto;
        }

        .footer-main {
          padding: var(--space-3xl) var(--space-lg);
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1.2fr;
          gap: var(--space-2xl);
          margin-bottom: var(--space-2xl);
        }

        /* Brand */
        .footer-logo {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: var(--space-md);
        }

        .footer-logo .logo-icon {
          font-size: 1.5rem;
        }

        .footer-tagline {
          color: var(--text-secondary);
          font-size: 0.9rem;
          line-height: 1.6;
          margin-bottom: var(--space-lg);
        }

        .social-links {
          display: flex;
          gap: var(--space-sm);
        }

        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background: var(--bg-glass);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-full);
          color: var(--text-secondary);
          transition: var(--transition-fast);
        }

        .social-link:hover {
          background: var(--accent-primary);
          border-color: var(--accent-primary);
          color: var(--bg-primary);
          transform: translateY(-2px);
        }

        /* Sections */
        .footer-section h4 {
          font-size: 1rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: var(--space-lg);
        }

        .footer-section ul {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }

        .footer-section a {
          color: var(--text-secondary);
          font-size: 0.9rem;
          transition: var(--transition-fast);
        }

        .footer-section a:hover {
          color: var(--accent-primary);
          padding-left: var(--space-sm);
        }

        /* Contact */
        .contact-list li {
          display: flex;
          gap: var(--space-sm);
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        .contact-icon {
          flex-shrink: 0;
        }

        /* Newsletter */
        .newsletter-section {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-2xl);
          padding: var(--space-xl);
          background: var(--bg-glass);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
        }

        .newsletter-content h4 {
          font-size: 1.1rem;
          margin-bottom: var(--space-xs);
        }

        .newsletter-content p {
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        .newsletter-form {
          display: flex;
          gap: var(--space-sm);
          flex: 1;
          max-width: 400px;
        }

        .newsletter-form .input {
          flex: 1;
        }

        /* Bottom */
        .footer-bottom {
          padding: var(--space-lg);
          border-top: 1px solid var(--border-subtle);
        }

        .footer-bottom p {
          color: var(--text-muted);
          font-size: 0.875rem;
        }

        .footer-links {
          display: flex;
          gap: var(--space-lg);
        }

        .footer-links a {
          color: var(--text-muted);
          font-size: 0.875rem;
        }

        .footer-links a:hover {
          color: var(--accent-primary);
        }

        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: var(--space-xl);
          }

          .newsletter-section {
            flex-direction: column;
            text-align: center;
          }

          .newsletter-form {
            width: 100%;
            max-width: none;
            flex-direction: column;
          }

          .footer-bottom .container {
            flex-direction: column;
            gap: var(--space-md);
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
}
