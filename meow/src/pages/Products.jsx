import { useState, useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { products, categories, subcategoryNames } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Products() {
  const { category } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 100000]);

  const currentCategory = categories.find(c => c.id === category);
  const subcategory = searchParams.get('subcategory');

  const filteredProducts = useMemo(() => {
    let result = [...products];
    
    // Filter by category
    if (category) {
      result = result.filter(p => p.category === category);
    }

    // Filter by subcategory
    if (subcategory) {
      result = result.filter(p => p.subcategory === subcategory);
    }

    // Filter by price range
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result.sort((a, b) => b.id - a.id);
        break;
      default:
        // Keep original order for featured
        break;
    }

    return result;
  }, [category, subcategory, sortBy, priceRange]);

  const handleSubcategoryClick = (sub) => {
    if (subcategory === sub) {
      searchParams.delete('subcategory');
    } else {
      searchParams.set('subcategory', sub);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="products-page page">
      <div className="container">
        {/* Page Header */}
        <div className="page-header">
          <div className="breadcrumb">
            <a href="/">หน้าแรก</a>
            <span>/</span>
            {currentCategory ? (
              <span>{currentCategory.name}</span>
            ) : (
              <span>สินค้าทั้งหมด</span>
            )}
          </div>
          <h1>
            {currentCategory ? (
              <>
                <span className="category-icon">{currentCategory.icon}</span>
                {currentCategory.name}
              </>
            ) : (
              'สินค้าทั้งหมด'
            )}
          </h1>
          <p className="text-secondary">
            พบ {filteredProducts.length} รายการ
          </p>
        </div>

        <div className="products-layout">
          {/* Sidebar Filters */}
          <aside className="filters-sidebar">
            {/* Subcategories */}
            {currentCategory && currentCategory.subcategories && (
              <div className="filter-section">
                <h4>หมวดหมู่ย่อย</h4>
                <div className="filter-options">
                  {currentCategory.subcategories.map(sub => (
                    <button
                      key={sub}
                      className={`filter-chip ${subcategory === sub ? 'active' : ''}`}
                      onClick={() => handleSubcategoryClick(sub)}
                    >
                      {subcategoryNames[sub] || sub}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Price Range */}
            <div className="filter-section">
              <h4>ช่วงราคา</h4>
              <div className="price-inputs">
                <div className="input-group">
                  <label>ต่ำสุด</label>
                  <input
                    type="number"
                    className="input"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
                    placeholder="฿0"
                  />
                </div>
                <span className="price-separator">-</span>
                <div className="input-group">
                  <label>สูงสุด</label>
                  <input
                    type="number"
                    className="input"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 100000])}
                    placeholder="฿100,000"
                  />
                </div>
              </div>
              <div className="price-presets">
                <button onClick={() => setPriceRange([0, 10000])}>ต่ำกว่า ฿10,000</button>
                <button onClick={() => setPriceRange([10000, 30000])}>฿10,000 - ฿30,000</button>
                <button onClick={() => setPriceRange([30000, 50000])}>฿30,000 - ฿50,000</button>
                <button onClick={() => setPriceRange([50000, 100000])}>฿50,000+</button>
              </div>
            </div>

            {/* All Categories (if no category selected) */}
            {!category && (
              <div className="filter-section">
                <h4>หมวดหมู่</h4>
                <div className="category-links">
                  {categories.map(cat => (
                    <a key={cat.id} href={`/products/${cat.id}`} className="category-link">
                      <span>{cat.icon}</span>
                      <span>{cat.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </aside>

          {/* Products Grid */}
          <main className="products-main">
            {/* Sort Bar */}
            <div className="sort-bar">
              <span className="sort-label">เรียงโดย:</span>
              <div className="sort-options">
                {[
                  { value: 'featured', label: 'แนะนำ' },
                  { value: 'newest', label: 'ใหม่ล่าสุด' },
                  { value: 'price-low', label: 'ราคา: ต่ำ-สูง' },
                  { value: 'price-high', label: 'ราคา: สูง-ต่ำ' },
                  { value: 'rating', label: 'คะแนนสูงสุด' }
                ].map(option => (
                  <button
                    key={option.value}
                    className={`sort-btn ${sortBy === option.value ? 'active' : ''}`}
                    onClick={() => setSortBy(option.value)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Products */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-4">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="no-products">
                <span className="no-products-icon">🔍</span>
                <h3>ไม่พบสินค้า</h3>
                <p>ลองปรับตัวกรองหรือค้นหาสินค้าอื่น</p>
              </div>
            )}
          </main>
        </div>
      </div>

      <style>{`
        .products-page {
          padding-top: calc(var(--header-height) + var(--space-xl));
          padding-bottom: var(--space-3xl);
        }

        .page-header {
          margin-bottom: var(--space-xl);
        }

        .breadcrumb {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          font-size: 0.875rem;
          color: var(--text-muted);
          margin-bottom: var(--space-md);
        }

        .breadcrumb a:hover {
          color: var(--accent-primary);
        }

        .page-header h1 {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          margin-bottom: var(--space-sm);
        }

        .category-icon {
          font-size: 2.5rem;
        }

        /* Layout */
        .products-layout {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: var(--space-xl);
        }

        /* Sidebar */
        .filters-sidebar {
          display: flex;
          flex-direction: column;
          gap: var(--space-xl);
        }

        .filter-section {
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          padding: var(--space-lg);
        }

        .filter-section h4 {
          font-size: 0.9rem;
          margin-bottom: var(--space-md);
          color: var(--text-primary);
        }

        .filter-options {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-sm);
        }

        .filter-chip {
          padding: var(--space-xs) var(--space-md);
          background: var(--bg-glass);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-full);
          font-size: 0.85rem;
          color: var(--text-secondary);
          transition: var(--transition-fast);
        }

        .filter-chip:hover {
          border-color: var(--accent-primary);
          color: var(--accent-primary);
        }

        .filter-chip.active {
          background: var(--accent-primary);
          border-color: var(--accent-primary);
          color: var(--bg-primary);
        }

        /* Price Inputs */
        .price-inputs {
          display: flex;
          align-items: flex-end;
          gap: var(--space-sm);
          margin-bottom: var(--space-md);
        }

        .price-inputs .input-group {
          flex: 1;
        }

        .price-inputs .input {
          padding: var(--space-sm);
          font-size: 0.875rem;
        }

        .price-separator {
          color: var(--text-muted);
          margin-bottom: var(--space-sm);
        }

        .price-presets {
          display: flex;
          flex-direction: column;
          gap: var(--space-xs);
        }

        .price-presets button {
          text-align: left;
          padding: var(--space-sm);
          background: var(--bg-glass);
          border-radius: var(--radius-sm);
          font-size: 0.85rem;
          color: var(--text-secondary);
          transition: var(--transition-fast);
        }

        .price-presets button:hover {
          background: rgba(0, 212, 255, 0.1);
          color: var(--accent-primary);
        }

        /* Category Links */
        .category-links {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }

        .category-link {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          padding: var(--space-sm);
          border-radius: var(--radius-md);
          color: var(--text-secondary);
          transition: var(--transition-fast);
        }

        .category-link:hover {
          background: var(--bg-glass);
          color: var(--accent-primary);
        }

        /* Sort Bar */
        .sort-bar {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          margin-bottom: var(--space-lg);
          padding: var(--space-md);
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
        }

        .sort-label {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .sort-options {
          display: flex;
          gap: var(--space-xs);
          flex-wrap: wrap;
        }

        .sort-btn {
          padding: var(--space-xs) var(--space-md);
          background: var(--bg-glass);
          border-radius: var(--radius-full);
          font-size: 0.85rem;
          color: var(--text-secondary);
          transition: var(--transition-fast);
        }

        .sort-btn:hover {
          color: var(--text-primary);
        }

        .sort-btn.active {
          background: var(--accent-gradient);
          color: var(--bg-primary);
        }

        /* No Products */
        .no-products {
          text-align: center;
          padding: var(--space-3xl);
        }

        .no-products-icon {
          font-size: 4rem;
          display: block;
          margin-bottom: var(--space-lg);
        }

        .no-products h3 {
          margin-bottom: var(--space-sm);
        }

        .no-products p {
          color: var(--text-secondary);
        }

        @media (max-width: 1024px) {
          .products-layout {
            grid-template-columns: 1fr;
          }

          .filters-sidebar {
            flex-direction: row;
            flex-wrap: wrap;
          }

          .filter-section {
            flex: 1;
            min-width: 200px;
          }
        }

        @media (max-width: 640px) {
          .sort-bar {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </div>
  );
}
