import { Link } from 'react-router-dom';
import { formatPrice, cartStorage } from '../utils/storage';

export default function ProductCard({ product }) {
  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    cartStorage.add(product);
    window.dispatchEvent(new Event('cartUpdate'));
  };

  return (
    <Link to={`/product/${product.id}`} className="product-card">
      {product.badge && (
        <span className="product-badge">{product.badge}</span>
      )}
      
      <div className="product-image">
        <img src={product.image} alt={product.name} loading="lazy" />
        <div className="product-overlay">
          <button className="quick-add-btn" onClick={handleAddToCart}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1"/>
              <circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            เพิ่มลงตะกร้า
          </button>
        </div>
      </div>
      
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-title">{product.name}</h3>
        
        <div className="product-rating">
          <div className="rating">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={`star ${i < Math.floor(product.rating) ? '' : 'empty'}`}>
                ★
              </span>
            ))}
          </div>
          <span className="review-count">({product.reviews})</span>
        </div>
        
        <div className="product-price">
          <span className="price-current">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="price-original">{formatPrice(product.originalPrice)}</span>
          )}
        </div>
      </div>

      <style>{`
        .product-card {
          position: relative;
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          overflow: hidden;
          transition: var(--transition-normal);
          display: block;
        }

        .product-card:hover {
          border-color: var(--accent-primary);
          transform: translateY(-8px);
          box-shadow: var(--shadow-glow);
        }

        .product-badge {
          position: absolute;
          top: var(--space-md);
          left: var(--space-md);
          padding: var(--space-xs) var(--space-sm);
          background: var(--accent-gradient);
          color: var(--bg-primary);
          font-size: 0.7rem;
          font-weight: 700;
          border-radius: var(--radius-sm);
          z-index: 2;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .product-image {
          position: relative;
          aspect-ratio: 1;
          background: linear-gradient(135deg, var(--bg-tertiary), var(--bg-secondary));
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .product-image img {
          width: 75%;
          height: 75%;
          object-fit: contain;
          transition: var(--transition-normal);
        }

        .product-card:hover .product-image img {
          transform: scale(1.1);
        }

        .product-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: var(--transition-fast);
        }

        .product-card:hover .product-overlay {
          opacity: 1;
        }

        .quick-add-btn {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          padding: var(--space-sm) var(--space-lg);
          background: var(--accent-gradient);
          color: var(--bg-primary);
          font-weight: 600;
          font-size: 0.875rem;
          border-radius: var(--radius-full);
          transform: translateY(10px);
          opacity: 0;
          transition: var(--transition-normal);
        }

        .product-card:hover .quick-add-btn {
          transform: translateY(0);
          opacity: 1;
        }

        .quick-add-btn:hover {
          box-shadow: var(--accent-glow);
        }

        .product-info {
          padding: var(--space-lg);
        }

        .product-category {
          display: block;
          font-size: 0.7rem;
          color: var(--accent-primary);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: var(--space-xs);
        }

        .product-title {
          font-size: 0.95rem;
          font-weight: 500;
          color: var(--text-primary);
          margin-bottom: var(--space-sm);
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          line-height: 1.4;
        }

        .product-rating {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          margin-bottom: var(--space-sm);
        }

        .rating {
          display: flex;
          gap: 1px;
        }

        .star {
          color: #ffc107;
          font-size: 0.875rem;
        }

        .star.empty {
          color: var(--text-muted);
        }

        .review-count {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .product-price {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
        }

        .price-current {
          font-size: 1.125rem;
          font-weight: 700;
          color: var(--accent-primary);
        }

        .price-original {
          font-size: 0.85rem;
          color: var(--text-muted);
          text-decoration: line-through;
        }
      `}</style>
    </Link>
  );
}
