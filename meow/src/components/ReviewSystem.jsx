import { useState } from 'react';
import { reviewStorage, userStorage, formatDate } from '../utils/storage';

export default function ReviewSystem({ productId }) {
  const [reviews, setReviews] = useState(reviewStorage.getByProduct(productId));
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const currentUser = userStorage.getCurrentUser();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!currentUser) {
      alert('กรุณาเข้าสู่ระบบก่อนเขียนรีวิว');
      return;
    }

    const newReview = reviewStorage.add({
      productId,
      userId: currentUser.id,
      userName: currentUser.name,
      rating,
      title,
      content
    });

    setReviews([newReview, ...reviews]);
    setShowForm(false);
    setTitle('');
    setContent('');
    setRating(5);
  };

  const averageRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : 0;

  return (
    <div className="review-system">
      {/* Summary */}
      <div className="review-summary">
        <div className="rating-overview">
          <div className="rating-big">
            <span className="rating-number">{averageRating}</span>
            <div className="rating-stars">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={`star ${i < Math.round(averageRating) ? '' : 'empty'}`}>★</span>
              ))}
            </div>
            <span className="total-reviews">{reviews.length} รีวิว</span>
          </div>
        </div>
        
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          ✍️ เขียนรีวิว
        </button>
      </div>

      {/* Review Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="review-form">
          <h4>เขียนรีวิวของคุณ</h4>
          
          <div className="rating-input">
            <label>คะแนน:</label>
            <div className="star-selector">
              {[1, 2, 3, 4, 5].map(num => (
                <button
                  key={num}
                  type="button"
                  className={`star-btn ${rating >= num ? 'active' : ''}`}
                  onClick={() => setRating(num)}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          <div className="input-group">
            <label>หัวข้อรีวิว</label>
            <input
              type="text"
              className="input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="สรุปความรู้สึกของคุณ"
              required
            />
          </div>

          <div className="input-group">
            <label>รายละเอียด</label>
            <textarea
              className="input"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="บอกเล่าประสบการณ์การใช้งานของคุณ..."
              rows={4}
              required
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>
              ยกเลิก
            </button>
            <button type="submit" className="btn btn-primary">
              โพสต์รีวิว
            </button>
          </div>
        </form>
      )}

      {/* Reviews List */}
      <div className="reviews-list">
        {reviews.length > 0 ? (
          reviews.map(review => (
            <div key={review.id} className="review-item">
              <div className="review-header">
                <div className="reviewer-info">
                  <div className="reviewer-avatar">
                    {review.userName?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <div>
                    <span className="reviewer-name">{review.userName || 'ผู้ใช้'}</span>
                    <span className="review-date">{formatDate(review.createdAt)}</span>
                  </div>
                </div>
                <div className="review-rating">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={`star ${i < review.rating ? '' : 'empty'}`}>★</span>
                  ))}
                </div>
              </div>
              
              <h5 className="review-title">{review.title}</h5>
              <p className="review-content">{review.content}</p>
              
              <div className="review-actions">
                <button className="helpful-btn">👍 มีประโยชน์</button>
                <button className="helpful-btn">👎</button>
              </div>
            </div>
          ))
        ) : (
          <div className="no-reviews">
            <span className="no-reviews-icon">📝</span>
            <p>ยังไม่มีรีวิวสำหรับสินค้านี้</p>
            <p className="text-muted">เป็นคนแรกที่รีวิวสินค้านี้!</p>
          </div>
        )}
      </div>

      <style>{`
        .review-system {
          display: flex;
          flex-direction: column;
          gap: var(--space-xl);
        }

        .review-summary {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--space-lg);
          background: var(--bg-glass);
          border-radius: var(--radius-lg);
        }

        .rating-big {
          display: flex;
          align-items: center;
          gap: var(--space-md);
        }

        .rating-number {
          font-size: 3rem;
          font-weight: 700;
          color: var(--accent-primary);
        }

        .rating-stars {
          display: flex;
        }

        .rating-stars .star {
          font-size: 1.5rem;
          color: #ffc107;
        }

        .rating-stars .star.empty {
          color: var(--text-muted);
        }

        .total-reviews {
          color: var(--text-secondary);
          margin-left: var(--space-md);
        }

        /* Form */
        .review-form {
          padding: var(--space-xl);
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
        }

        .review-form h4 {
          margin-bottom: var(--space-lg);
        }

        .rating-input {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          margin-bottom: var(--space-lg);
        }

        .star-selector {
          display: flex;
          gap: var(--space-xs);
        }

        .star-btn {
          font-size: 1.75rem;
          color: var(--text-muted);
          transition: var(--transition-fast);
        }

        .star-btn.active,
        .star-btn:hover {
          color: #ffc107;
        }

        .review-form .input-group {
          margin-bottom: var(--space-md);
        }

        .review-form textarea.input {
          resize: vertical;
          min-height: 100px;
        }

        .form-actions {
          display: flex;
          gap: var(--space-md);
          justify-content: flex-end;
          margin-top: var(--space-lg);
        }

        /* Reviews List */
        .reviews-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-lg);
        }

        .review-item {
          padding: var(--space-lg);
          background: var(--bg-glass);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
        }

        .review-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: var(--space-md);
        }

        .reviewer-info {
          display: flex;
          align-items: center;
          gap: var(--space-md);
        }

        .reviewer-avatar {
          width: 40px;
          height: 40px;
          background: var(--accent-gradient);
          border-radius: var(--radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          color: var(--bg-primary);
        }

        .reviewer-name {
          display: block;
          font-weight: 500;
        }

        .review-date {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .review-rating {
          display: flex;
        }

        .review-rating .star {
          color: #ffc107;
        }

        .review-rating .star.empty {
          color: var(--text-muted);
        }

        .review-title {
          font-size: 1rem;
          margin-bottom: var(--space-sm);
        }

        .review-content {
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: var(--space-md);
        }

        .review-actions {
          display: flex;
          gap: var(--space-sm);
        }

        .helpful-btn {
          padding: var(--space-xs) var(--space-md);
          background: var(--bg-glass);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-full);
          font-size: 0.85rem;
          color: var(--text-secondary);
          transition: var(--transition-fast);
        }

        .helpful-btn:hover {
          border-color: var(--accent-primary);
          color: var(--accent-primary);
        }

        /* No Reviews */
        .no-reviews {
          text-align: center;
          padding: var(--space-2xl);
        }

        .no-reviews-icon {
          font-size: 3rem;
          display: block;
          margin-bottom: var(--space-md);
        }
      `}</style>
    </div>
  );
}
