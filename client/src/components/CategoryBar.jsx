const CATEGORIES = [
  { id: "", label: "All Goods" },
  { id: "beauty", label: "Beauty" },
  { id: "fragrances", label: "Fragrances" },
  { id: "furniture", label: "Furniture" },
  { id: "groceries", label: "Pantry & Groceries" },
  { id: "smartphones", label: "Smartphones" },
  { id: "laptops", label: "Laptops" },
];

export default function CategoryBar({
  activeCategory,
  onSelectCategory,
  sortBy,
  onSortChange,
  totalCount,
  searchQuery,
}) {
  return (
    <section className="catalog-toolbar container" aria-label="Catalog filters">
      <div className="catalog-heading-row">
        <div>
          <h1 className="catalog-title">
            {searchQuery
              ? `Results for "${searchQuery}"`
              : CATEGORIES.find((c) => c.id === activeCategory)?.label || "All Goods"}
          </h1>
          <p className="catalog-subtitle">
            {totalCount} {totalCount === 1 ? "item" : "items"} available
          </p>
        </div>

        <div className="sort-control">
          <label htmlFor="sort-select" className="sort-label">
            Sort
          </label>
          <select
            id="sort-select"
            className="sort-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating-desc">Highest Rated</option>
          </select>
        </div>
      </div>

      <div className="category-pills" role="tablist" aria-label="Product categories">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id || "all"}
            type="button"
            role="tab"
            aria-selected={activeCategory === cat.id && !searchQuery}
            className={`category-pill ${
              activeCategory === cat.id && !searchQuery ? "is-active" : ""
            }`}
            onClick={() => onSelectCategory(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </section>
  );
}
