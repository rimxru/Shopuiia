import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { formatPrice, cartStorage, reviewStorage } from '../utils/storage';
import ProductCard from '../components/ProductCard';
import ReviewSystem from '../components/ReviewSystem';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState('specs');
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    const found = products.find(p => p.id === parseInt(id));
    setProduct(found);
    setActiveImage(0);
    setQuantity(1);
    setAddedToCart(false);
  }, [id]);

  if (!product) {
    return (
      <div className="page product-not-found">
        <div className="container text-center">
          <h2>ไม่พบสินค้า</h2>
          <p className="text-secondary">สินค้าที่คุณกำลังค้นหาไม่มีอยู่หรือถูกลบแล้ว</p>
          <Link to="/products" className="btn btn-primary mt-lg">กลับไปหน้าสินค้า</Link>
        </div>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    cartStorage.add(product, quantity);
    window.dispatchEvent(new Event('cartUpdate'));
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const discount = product.originalPrice 
    ? Math.round((1 - product.price / product.originalPrice) * 100) 
    : 0;

  // Generate multiple images (using same image for demo)
  const images = [product.image, product.image, product.image];

  return (
    <div className="product-detail-page page">
      <div className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/">หน้าแรก</Link>
          <span>/</span>
          <Link to={`/products/${product.category}`}>{product.category}</Link>
          <span>/</span>
          <span>{product.name}</span>
        </div>

        {/* Product Main */}
        <div className="product-main">
          {/* Gallery */}
          <div className="product-gallery">
            <div className="main-image">
              <img src={images[activeImage]} alt={product.name} />
              {product.badge && <span className="product-badge">{product.badge}</span>}
            </div>
            <div className="thumbnail-list">
              {images.map((img, index) => (
                <button
                  key={index}
                  className={`thumbnail ${activeImage === index ? 'active' : ''}`}
                  onClick={() => setActiveImage(index)}
                >
                  <img src={img} alt={`${product.name} ${index + 1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="product-info-section">
            <span className="product-category-tag">{product.category}</span>
            <h1>{product.name}</h1>
            
            {/* Rating */}
            <div className="product-rating">
              <div className="rating">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={`star ${i < Math.floor(product.rating) ? '' : 'empty'}`}>★</span>
                ))}
              </div>
              <span className="rating-value">{product.rating}</span>
              <span className="review-count">({product.reviews} รีวิว)</span>
            </div>

            {/* Price */}
            <div className="price-section">
              <span className="current-price">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <>
                  <span className="original-price">{formatPrice(product.originalPrice)}</span>
                  <span className="discount-badge">-{discount}%</span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="product-description">{product.description}</p>

            {/* Stock */}
            <div className="stock-info">
              {product.stock > 10 ? (
                <span className="in-stock">✓ มีสินค้า ({product.stock} ชิ้น)</span>
              ) : product.stock > 0 ? (
                <span className="low-stock">⚠ เหลือเพียง {product.stock} ชิ้น</span>
              ) : (
                <span className="out-stock">✗ สินค้าหมด</span>
              )}
            </div>

            {/* Quantity & Add to Cart */}
            <div className="purchase-section">
              <div className="quantity-selector">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  −
                </button>
                <span>{quantity}</span>
                <button 
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                >
                  +
                </button>
              </div>
              <button 
                className={`btn btn-primary btn-lg add-to-cart ${addedToCart ? 'added' : ''}`}
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                {addedToCart ? (
                  <>✓ เพิ่มแล้ว!</>
                ) : (
                  <>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="9" cy="21" r="1"/>
                      <circle cx="20" cy="21" r="1"/>
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                    </svg>
                    เพิ่มลงตะกร้า
                  </>
                )}
              </button>
            </div>

            {/* Features */}
            <div className="quick-features">
              <div className="feature">
                <span className="feature-icon">🚚</span>
                <span>จัดส่งฟรี</span>
              </div>
              <div className="feature">
                <span className="feature-icon">🛡️</span>
                <span>รับประกัน 2 ปี</span>
              </div>
              <div className="feature">
                <span className="feature-icon">↩️</span>
                <span>คืนได้ 30 วัน</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="product-tabs">
          <div className="tab-nav">
            <button 
              className={`tab-btn ${activeTab === 'specs' ? 'active' : ''}`}
              onClick={() => setActiveTab('specs')}
            >
              สเปคสินค้า
            </button>
            <button 
              className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
              onClick={() => setActiveTab('reviews')}
            >
              รีวิว ({product.reviews})
            </button>
            <button 
              className={`tab-btn ${activeTab === 'qa' ? 'active' : ''}`}
              onClick={() => setActiveTab('qa')}
            >
              ถาม-ตอบ
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'specs' && (
              <div className="specs-table">
                {product.specs && Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="spec-row">
                    <span className="spec-label">{key}</span>
                    <span className="spec-value">{value}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && (
              <ReviewSystem productId={product.id} />
            )}

            {activeTab === 'qa' && (
              <div className="qa-section">
                <div className="qa-empty">
                  <span className="qa-icon">💬</span>
                  <p>ยังไม่มีคำถามสำหรับสินค้านี้</p>
                  <button className="btn btn-outline">ถามคำถาม</button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="related-products">
            <h2>สินค้าที่เกี่ยวข้อง</h2>
            <div className="grid grid-4">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      <style>{`
        .product-detail-page {
          padding-top: calc(var(--header-height) + var(--space-xl));
          padding-bottom: var(--space-3xl);
        }

        .breadcrumb {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          font-size: 0.875rem;
          color: var(--text-muted);
          margin-bottom: var(--space-xl);
        }

        .breadcrumb a:hover {
          color: var(--accent-primary);
        }

        /* Product Main */
        .product-main {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-3xl);
          margin-bottom: var(--space-3xl);
        }

        /* Gallery */
        .product-gallery {
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
        }

        .main-image {
          position: relative;
          aspect-ratio: 1;
          background: linear-gradient(135deg, var(--bg-tertiary), var(--bg-secondary));
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-xl);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .main-image img {
          max-width: 80%;
          max-height: 80%;
          object-fit: contain;
        }

        .main-image .product-badge {
          position: absolute;
          top: var(--space-lg);
          left: var(--space-lg);
          padding: var(--space-xs) var(--space-md);
          background: var(--accent-gradient);
          color: var(--bg-primary);
          font-weight: 600;
          border-radius: var(--radius-sm);
        }

        .thumbnail-list {
          display: flex;
          gap: var(--space-sm);
        }

        .thumbnail {
          width: 80px;
          height: 80px;
          background: var(--bg-tertiary);
          border: 2px solid var(--border-subtle);
          border-radius: var(--radius-md);
          overflow: hidden;
          cursor: pointer;
          transition: var(--transition-fast);
        }

        .thumbnail:hover,
        .thumbnail.active {
          border-color: var(--accent-primary);
        }

        .thumbnail img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          padding: var(--space-xs);
        }

        /* Product Info */
        .product-info-section {
          display: flex;
          flex-direction: column;
        }

        .product-category-tag {
          display: inline-block;
          padding: var(--space-xs) var(--space-md);
          background: var(--bg-glass);
          border: 1px solid var(--border-accent);
          border-radius: var(--radius-full);
          font-size: 0.75rem;
          color: var(--accent-primary);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          width: fit-content;
          margin-bottom: var(--space-md);
        }

        .product-info-section h1 {
          font-size: 1.75rem;
          margin-bottom: var(--space-md);
        }

        .product-rating {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          margin-bottom: var(--space-lg);
        }

        .rating-value {
          font-weight: 600;
          color: var(--text-primary);
        }

        .review-count {
          color: var(--text-muted);
          font-size: 0.9rem;
        }

        /* Price */
        .price-section {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          margin-bottom: var(--space-lg);
        }

        .current-price {
          font-size: 2rem;
          font-weight: 700;
          color: var(--accent-primary);
        }

        .original-price {
          font-size: 1.25rem;
          color: var(--text-muted);
          text-decoration: line-through;
        }

        .discount-badge {
          padding: var(--space-xs) var(--space-sm);
          background: var(--error);
          color: white;
          font-size: 0.875rem;
          font-weight: 600;
          border-radius: var(--radius-sm);
        }

        .product-description {
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: var(--space-lg);
        }

        .stock-info {
          margin-bottom: var(--space-lg);
        }

        .in-stock {
          color: var(--success);
        }

        .low-stock {
          color: var(--warning);
        }

        .out-stock {
          color: var(--error);
        }

        /* Purchase Section */
        .purchase-section {
          display: flex;
          gap: var(--space-md);
          margin-bottom: var(--space-xl);
        }

        .quantity-selector {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          padding: var(--space-sm) var(--space-md);
          background: var(--bg-glass);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
        }

        .quantity-selector button {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-tertiary);
          border-radius: var(--radius-sm);
          color: var(--text-primary);
          font-size: 1.25rem;
          transition: var(--transition-fast);
        }

        .quantity-selector button:hover:not(:disabled) {
          background: var(--accent-primary);
          color: var(--bg-primary);
        }

        .quantity-selector button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .quantity-selector span {
          min-width: 40px;
          text-align: center;
          font-weight: 600;
        }

        .add-to-cart {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-sm);
        }

        .add-to-cart.added {
          background: var(--success);
        }

        /* Quick Features */
        .quick-features {
          display: flex;
          gap: var(--space-lg);
          padding: var(--space-lg);
          background: var(--bg-glass);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
        }

        .quick-features .feature {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        .feature-icon {
          font-size: 1.25rem;
        }

        /* Tabs */
        .product-tabs {
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-xl);
          overflow: hidden;
          margin-bottom: var(--space-3xl);
        }

        .tab-nav {
          display: flex;
          border-bottom: 1px solid var(--border-subtle);
        }

        .tab-btn {
          flex: 1;
          padding: var(--space-lg);
          font-weight: 500;
          color: var(--text-secondary);
          transition: var(--transition-fast);
          position: relative;
        }

        .tab-btn::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: var(--accent-primary);
          transform: scaleX(0);
          transition: var(--transition-fast);
        }

        .tab-btn:hover {
          color: var(--text-primary);
        }

        .tab-btn.active {
          color: var(--accent-primary);
        }

        .tab-btn.active::after {
          transform: scaleX(1);
        }

        .tab-content {
          padding: var(--space-xl);
        }

        /* Specs Table */
        .specs-table {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }

        .spec-row {
          display: flex;
          padding: var(--space-md);
          background: var(--bg-glass);
          border-radius: var(--radius-md);
        }

        .spec-row:nth-child(even) {
          background: transparent;
        }

        .spec-label {
          width: 200px;
          font-weight: 500;
          color: var(--text-secondary);
          text-transform: capitalize;
        }

        .spec-value {
          flex: 1;
          color: var(--text-primary);
        }

        /* Q&A */
        .qa-section {
          padding: var(--space-xl);
        }

        .qa-empty {
          text-align: center;
          color: var(--text-secondary);
        }

        .qa-icon {
          font-size: 3rem;
          display: block;
          margin-bottom: var(--space-md);
        }

        .qa-empty p {
          margin-bottom: var(--space-lg);
        }

        /* Related Products */
        .related-products h2 {
          margin-bottom: var(--space-xl);
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .product-main {
            grid-template-columns: 1fr;
          }

          .quick-features {
            flex-wrap: wrap;
          }
        }

        @media (max-width: 640px) {
          .purchase-section {
            flex-direction: column;
          }

          .tab-btn {
            padding: var(--space-md);
            font-size: 0.9rem;
          }
        }
      `}</style>
    </div>
  );
}
