import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { cartStorage, formatPrice } from '../utils/storage';

export default function Cart() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setCart(cartStorage.get());
  }, []);

  const updateQuantity = (productId, quantity) => {
    const updated = cartStorage.update(productId, quantity);
    setCart(updated);
    window.dispatchEvent(new Event('cartUpdate'));
  };

  const removeItem = (productId) => {
    const updated = cartStorage.remove(productId);
    setCart(updated);
    window.dispatchEvent(new Event('cartUpdate'));
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 1500 ? 0 : 100;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="cart-page page empty-cart">
        <div className="container text-center">
          <div className="empty-cart-content">
            <span className="cart-icon">🛒</span>
            <h2>ตะกร้าว่างเปล่า</h2>
            <p className="text-secondary">คุณยังไม่ได้เพิ่มสินค้าลงตะกร้า</p>
            <Link to="/products" className="btn btn-primary btn-lg">
              เลือกซื้อสินค้า
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page page">
      <div className="container">
        <h1>🛒 ตะกร้าสินค้า</h1>
        <p className="text-secondary mb-lg">{cart.length} รายการ</p>

        <div className="cart-layout">
          {/* Cart Items */}
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <div className="item-image">
                  <img src={item.image} alt={item.name} />
                </div>
                
                <div className="item-details">
                  <Link to={`/product/${item.id}`} className="item-name">
                    {item.name}
                  </Link>
                  <span className="item-category">{item.category}</span>
                  <span className="item-price-mobile">{formatPrice(item.price)}</span>
                </div>

                <div className="item-quantity">
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    disabled={item.quantity >= item.stock}
                  >
                    +
                  </button>
                </div>

                <div className="item-price">
                  {formatPrice(item.price * item.quantity)}
                  {item.quantity > 1 && (
                    <span className="unit-price">{formatPrice(item.price)} x {item.quantity}</span>
                  )}
                </div>

                <button 
                  className="remove-btn"
                  onClick={() => removeItem(item.id)}
                  aria-label="ลบสินค้า"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="3 6 5 6 21 6"/>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                  </svg>
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="order-summary">
            <h3>สรุปคำสั่งซื้อ</h3>
            
            <div className="summary-rows">
              <div className="summary-row">
                <span>ยอดรวมสินค้า</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="summary-row">
                <span>ค่าจัดส่ง</span>
                <span className={shipping === 0 ? 'free-shipping' : ''}>
                  {shipping === 0 ? 'ฟรี' : formatPrice(shipping)}
                </span>
              </div>
              {shipping > 0 && (
                <div className="shipping-note">
                  สั่งเพิ่มอีก {formatPrice(1500 - subtotal)} เพื่อรับส่งฟรี!
                </div>
              )}
              <div className="summary-divider"></div>
              <div className="summary-row total">
                <span>ยอดชำระทั้งหมด</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <button 
              className="btn btn-primary btn-lg checkout-btn"
              onClick={() => navigate('/checkout')}
            >
              ดำเนินการชำระเงิน
            </button>

            <div className="secure-note">
              <span>🔒</span>
              ชำระเงินปลอดภัย 100%
            </div>

            {/* Promo Code */}
            <div className="promo-section">
              <h4>โค้ดส่วนลด</h4>
              <div className="promo-input">
                <input 
                  type="text" 
                  className="input" 
                  placeholder="ใส่โค้ดส่วนลด" 
                />
                <button className="btn btn-secondary">ใช้โค้ด</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .cart-page {
          padding-top: calc(var(--header-height) + var(--space-xl));
          padding-bottom: var(--space-3xl);
        }

        .cart-page h1 {
          margin-bottom: var(--space-xs);
        }

        /* Empty Cart */
        .empty-cart {
          display: flex;
          align-items: center;
          min-height: 70vh;
        }

        .empty-cart-content {
          padding: var(--space-3xl);
        }

        .cart-icon {
          font-size: 5rem;
          display: block;
          margin-bottom: var(--space-lg);
          opacity: 0.5;
        }

        .empty-cart h2 {
          margin-bottom: var(--space-sm);
        }

        .empty-cart p {
          margin-bottom: var(--space-xl);
        }

        /* Cart Layout */
        .cart-layout {
          display: grid;
          grid-template-columns: 1fr 380px;
          gap: var(--space-xl);
          align-items: start;
        }

        /* Cart Items */
        .cart-items {
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
        }

        .cart-item {
          display: grid;
          grid-template-columns: 100px 1fr auto auto auto;
          gap: var(--space-lg);
          align-items: center;
          padding: var(--space-lg);
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          transition: var(--transition-fast);
        }

        .cart-item:hover {
          border-color: var(--border-accent);
        }

        .item-image {
          width: 100px;
          height: 100px;
          background: var(--bg-tertiary);
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .item-image img {
          max-width: 80%;
          max-height: 80%;
          object-fit: contain;
        }

        .item-details {
          display: flex;
          flex-direction: column;
          gap: var(--space-xs);
        }

        .item-name {
          font-weight: 500;
          color: var(--text-primary);
        }

        .item-name:hover {
          color: var(--accent-primary);
        }

        .item-category {
          font-size: 0.8rem;
          color: var(--text-muted);
          text-transform: uppercase;
        }

        .item-price-mobile {
          display: none;
          font-weight: 600;
          color: var(--accent-primary);
        }

        /* Quantity */
        .item-quantity {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          padding: var(--space-xs);
          background: var(--bg-glass);
          border-radius: var(--radius-md);
        }

        .item-quantity button {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-tertiary);
          border-radius: var(--radius-sm);
          color: var(--text-primary);
          transition: var(--transition-fast);
        }

        .item-quantity button:hover:not(:disabled) {
          background: var(--accent-primary);
          color: var(--bg-primary);
        }

        .item-quantity button:disabled {
          opacity: 0.3;
        }

        .item-quantity span {
          min-width: 32px;
          text-align: center;
          font-weight: 600;
        }

        /* Price */
        .item-price {
          text-align: right;
          min-width: 120px;
        }

        .item-price {
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--accent-primary);
        }

        .unit-price {
          display: block;
          font-size: 0.8rem;
          font-weight: 400;
          color: var(--text-muted);
        }

        .remove-btn {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
          border-radius: var(--radius-full);
          transition: var(--transition-fast);
        }

        .remove-btn:hover {
          background: rgba(255, 68, 102, 0.1);
          color: var(--error);
        }

        /* Order Summary */
        .order-summary {
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-xl);
          padding: var(--space-xl);
          position: sticky;
          top: calc(var(--header-height) + var(--space-lg));
        }

        .order-summary h3 {
          margin-bottom: var(--space-lg);
        }

        .summary-rows {
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
          margin-bottom: var(--space-lg);
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          color: var(--text-secondary);
        }

        .summary-row.total {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .summary-row.total span:last-child {
          color: var(--accent-primary);
        }

        .free-shipping {
          color: var(--success);
          font-weight: 500;
        }

        .shipping-note {
          font-size: 0.85rem;
          color: var(--warning);
          padding: var(--space-sm);
          background: rgba(255, 170, 0, 0.1);
          border-radius: var(--radius-sm);
        }

        .summary-divider {
          height: 1px;
          background: var(--border-subtle);
        }

        .checkout-btn {
          width: 100%;
          margin-bottom: var(--space-md);
        }

        .secure-note {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-sm);
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-bottom: var(--space-xl);
        }

        .promo-section {
          border-top: 1px solid var(--border-subtle);
          padding-top: var(--space-lg);
        }

        .promo-section h4 {
          font-size: 0.9rem;
          margin-bottom: var(--space-md);
        }

        .promo-input {
          display: flex;
          gap: var(--space-sm);
        }

        .promo-input .input {
          flex: 1;
        }

        @media (max-width: 1024px) {
          .cart-layout {
            grid-template-columns: 1fr;
          }

          .order-summary {
            position: static;
          }
        }

        @media (max-width: 768px) {
          .cart-item {
            grid-template-columns: 80px 1fr auto;
            grid-template-rows: auto auto;
          }

          .item-image {
            width: 80px;
            height: 80px;
            grid-row: span 2;
          }

          .item-details {
            grid-column: 2;
          }

          .item-price-mobile {
            display: block;
          }

          .item-quantity {
            grid-column: 2;
            justify-self: start;
          }

          .item-price {
            display: none;
          }

          .remove-btn {
            grid-row: span 2;
          }
        }
      `}</style>
    </div>
  );
}
