import { Link } from 'react-router-dom';
import { products, categories } from '../data/products';
import { formatPrice } from '../utils/storage';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const featuredProducts = products.filter(p => p.badge).slice(0, 4);
  const laptops = products.filter(p => p.category === 'laptops').slice(0, 4);
  const gaming = products.filter(p => p.subcategory === 'gaming').slice(0, 4);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="container hero-content">
          <div className="hero-text animate-slideUp">
            <span className="hero-badge">🎮 Gaming & Electronics</span>
            <h1>
              ค้นพบเทคโนโลยี
              <span className="text-gradient"> แห่งอนาคต</span>
            </h1>
            <p>
              ศูนย์รวมสินค้าไอทีและอุปกรณ์อิเล็กทรอนิกส์ชั้นนำ 
              Gaming Gear, Laptops, Smartphones และอื่นๆ อีกมากมาย
            </p>
            <div className="hero-buttons">
              <Link to="/products" className="btn btn-primary btn-lg">
                เลือกซื้อสินค้า
              </Link>
              <Link to="/products/laptops" className="btn btn-secondary btn-lg">
                ดูแล็ปท็อป
              </Link>
            </div>
          </div>
          <div className="hero-image animate-fadeIn">
            <div className="hero-product-showcase">
              <img 
                src="/src/assets/products/1.png" 
                alt="Featured Product"
              />
              <div className="hero-glow"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section categories-section">
        <div className="container">
          <div className="section-header">
            <h2>หมวดหมู่สินค้า</h2>
            <p className="text-secondary">เลือกดูสินค้าตามหมวดหมู่ที่คุณสนใจ</p>
          </div>
          <div className="categories-grid">
            {categories.map((cat, index) => (
              <Link 
                to={`/products/${cat.id}`} 
                key={cat.id} 
                className="category-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className="category-icon">{cat.icon}</span>
                <span className="category-name">{cat.name}</span>
                <span className="category-arrow">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section">
        <div className="container">
          <div className="section-header flex-between">
            <div>
              <h2>สินค้าแนะนำ</h2>
              <p className="text-secondary">สินค้ายอดนิยมและมาใหม่</p>
            </div>
            <Link to="/products" className="btn btn-outline">ดูทั้งหมด</Link>
          </div>
          <div className="products-grid grid grid-4 stagger-animate">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Banner Section */}
      <section className="section promo-section">
        <div className="container">
          <div className="promo-banner">
            <div className="promo-content">
              <span className="promo-tag">🔥 โปรโมชั่นพิเศษ</span>
              <h2>ลดสูงสุด <span className="text-gradient">30%</span></h2>
              <p>Gaming Gear และ อุปกรณ์เสริม ลดราคาพิเศษ เฉพาะสัปดาห์นี้เท่านั้น!</p>
              <Link to="/products/peripherals" className="btn btn-primary btn-lg">
                ช้อปเลย
              </Link>
            </div>
            <div className="promo-image">
              <img 
                src="/src/assets/products/12.png" 
                alt="Promotion"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Laptops Section */}
      <section className="section">
        <div className="container">
          <div className="section-header flex-between">
            <div>
              <h2>💻 แล็ปท็อป</h2>
              <p className="text-secondary">แล็ปท็อปสำหรับทุกการใช้งาน</p>
            </div>
            <Link to="/products/laptops" className="btn btn-outline">ดูทั้งหมด</Link>
          </div>
          <div className="products-grid grid grid-4 stagger-animate">
            {laptops.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Gaming Section */}
      <section className="section gaming-section">
        <div className="container">
          <div className="section-header flex-between">
            <div>
              <h2>🎮 Gaming Collection</h2>
              <p className="text-secondary">อุปกรณ์สำหรับเกมเมอร์ตัวจริง</p>
            </div>
            <Link to="/products?subcategory=gaming" className="btn btn-outline">ดูทั้งหมด</Link>
          </div>
          <div className="products-grid grid grid-4 stagger-animate">
            {gaming.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <span className="feature-icon">🚚</span>
              <h4>จัดส่งฟรี</h4>
              <p>สั่งซื้อครบ 1,500 บาท จัดส่งฟรีทั่วประเทศ</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">🛡️</span>
              <h4>รับประกันสินค้า</h4>
              <p>สินค้าทุกชิ้นรับประกันคุณภาพจากผู้ผลิต</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">💳</span>
              <h4>ชำระเงินปลอดภัย</h4>
              <p>หลากหลายช่องทางการชำระเงินที่ปลอดภัย</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">🎧</span>
              <h4>บริการลูกค้า 24/7</h4>
              <p>ทีมงานพร้อมให้บริการตลอด 24 ชั่วโมง</p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .home-page {
          flex: 1;
        }

        /* Hero Section */
        .hero {
          position: relative;
          min-height: 90vh;
          display: flex;
          align-items: center;
          padding-top: var(--header-height);
          overflow: hidden;
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          background: 
            radial-gradient(ellipse at top right, rgba(0, 212, 255, 0.15) 0%, transparent 50%),
            radial-gradient(ellipse at bottom left, rgba(0, 102, 255, 0.1) 0%, transparent 50%);
        }

        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-3xl);
          align-items: center;
          position: relative;
          z-index: 1;
        }

        .hero-badge {
          display: inline-block;
          padding: var(--space-xs) var(--space-md);
          background: var(--bg-glass);
          border: 1px solid var(--border-accent);
          border-radius: var(--radius-full);
          font-size: 0.875rem;
          color: var(--accent-primary);
          margin-bottom: var(--space-lg);
        }

        .hero-text h1 {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: var(--space-lg);
        }

        .hero-text p {
          font-size: 1.125rem;
          color: var(--text-secondary);
          max-width: 500px;
          margin-bottom: var(--space-xl);
        }

        .hero-buttons {
          display: flex;
          gap: var(--space-md);
          flex-wrap: wrap;
        }

        .hero-image {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .hero-product-showcase {
          position: relative;
          width: 100%;
          max-width: 500px;
        }

        .hero-product-showcase img {
          width: 100%;
          filter: drop-shadow(0 20px 40px rgba(0, 0, 0, 0.4));
          animation: float 4s ease-in-out infinite;
        }

        .hero-glow {
          position: absolute;
          bottom: -20%;
          left: 50%;
          transform: translateX(-50%);
          width: 80%;
          height: 100px;
          background: radial-gradient(ellipse, rgba(0, 212, 255, 0.3), transparent);
          filter: blur(40px);
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }

        /* Section Headers */
        .section-header {
          margin-bottom: var(--space-xl);
        }

        .section-header h2 {
          margin-bottom: var(--space-xs);
        }

        /* Categories */
        .categories-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: var(--space-md);
        }

        .category-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-sm);
          padding: var(--space-xl) var(--space-md);
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          text-align: center;
          transition: var(--transition-normal);
          animation: slideUp 0.5s ease both;
        }

        .category-card:hover {
          border-color: var(--accent-primary);
          transform: translateY(-8px);
          box-shadow: var(--shadow-glow);
        }

        .category-icon {
          font-size: 2.5rem;
        }

        .category-name {
          font-weight: 500;
          color: var(--text-primary);
        }

        .category-arrow {
          color: var(--accent-primary);
          opacity: 0;
          transform: translateX(-10px);
          transition: var(--transition-fast);
        }

        .category-card:hover .category-arrow {
          opacity: 1;
          transform: translateX(0);
        }

        /* Products Grid */
        .products-grid {
          margin-top: var(--space-lg);
        }

        /* Promo Banner */
        .promo-banner {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-2xl);
          align-items: center;
          padding: var(--space-3xl);
          background: linear-gradient(135deg, rgba(0, 212, 255, 0.1), rgba(0, 102, 255, 0.1));
          border: 1px solid var(--border-accent);
          border-radius: var(--radius-xl);
          overflow: hidden;
        }

        .promo-tag {
          display: inline-block;
          padding: var(--space-xs) var(--space-md);
          background: var(--accent-gradient);
          color: var(--bg-primary);
          font-size: 0.875rem;
          font-weight: 600;
          border-radius: var(--radius-full);
          margin-bottom: var(--space-md);
        }

        .promo-content h2 {
          font-size: 2.5rem;
          margin-bottom: var(--space-md);
        }

        .promo-content p {
          color: var(--text-secondary);
          margin-bottom: var(--space-lg);
        }

        .promo-image {
          display: flex;
          justify-content: center;
        }

        .promo-image img {
          max-width: 100%;
          max-height: 300px;
          object-fit: contain;
        }

        /* Features */
        .features-section {
          background: var(--bg-secondary);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-lg);
        }

        .feature-card {
          text-align: center;
          padding: var(--space-xl);
        }

        .feature-icon {
          font-size: 2.5rem;
          display: block;
          margin-bottom: var(--space-md);
        }

        .feature-card h4 {
          margin-bottom: var(--space-sm);
        }

        .feature-card p {
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .hero-content {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .hero-text p {
            margin: 0 auto var(--space-xl);
          }

          .hero-buttons {
            justify-content: center;
          }

          .hero-image {
            order: -1;
          }

          .categories-grid {
            grid-template-columns: repeat(3, 1fr);
          }

          .promo-banner {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .categories-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .features-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
