import { useState } from "react";
import { Button, Card, Collapse, Container } from "react-bootstrap";
import { ArrowRight, Camera, Cable, Headphones, Laptop, Monitor, Package, ShieldCheck, SlidersHorizontal, Smartphone, Sparkles, Tablet, Watch } from "lucide-react";
import { Link } from "react-router-dom";

import AppNavbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import FilterPanel from "../components/FilterPanel";
import SortDropdown from "../components/SortDropdown";
import ProductList from "../components/ProductList";

const categoryIcons = {
  Mobile: Smartphone,
  Tablet,
  Laptop,
  Headphones,
  Accessories: Cable,
  Monitor,
  Camera,
  Wearable: Watch,
};

function sortProducts(productsToSort, sortOption) {
  const sortedProducts = [...productsToSort];

  sortedProducts.sort((firstProduct, secondProduct) => {
    switch (sortOption) {
      case "price-asc":
        return firstProduct.price - secondProduct.price;
      case "price-desc":
        return secondProduct.price - firstProduct.price;
      case "rating-asc":
        return firstProduct.rating - secondProduct.rating;
      case "rating-desc":
        return secondProduct.rating - firstProduct.rating;
      case "name-asc":
        return firstProduct.name.localeCompare(secondProduct.name);
      case "name-desc":
        return secondProduct.name.localeCompare(firstProduct.name);
      default:
        return 0;
    }
  });

  return sortedProducts;
}

function filterProducts(products, search, filters) {
  let filteredProducts = [...products];
  if (search !== "") {
    const searchText = search.toLowerCase();
    filteredProducts = filteredProducts.filter(
      (product) =>
        product.name.toLowerCase().includes(searchText) ||
        product.brand.toLowerCase().includes(searchText),
    );
  }
  if (filters.category !== "All") {
    filteredProducts = filteredProducts.filter(
      (product) => product.category === filters.category,
    );
  }
  if (filters.brand !== "All") {
    filteredProducts = filteredProducts.filter(
      (product) => product.brand === filters.brand,
    );
  }
  if (filters.stock === "In Stock") {
    filteredProducts = filteredProducts.filter((product) => product.stock > 0);
  } else if (filters.stock === "Out of Stock") {
    filteredProducts = filteredProducts.filter((product) => product.stock === 0);
  } else if (filters.stock !== "All") {
    filteredProducts = [];
  }

  return filteredProducts;
}

// A category card displays one existing product photo and the category count.
function CategoryCard({ category, products, selectedCategory, onSelect }) {
  const Icon = categoryIcons[category] || Package;
  const categoryProducts = products.filter((product) => product.category === category);
  const previewProduct = categoryProducts.find((product) => product.stock > 0) || categoryProducts[0];
  const isSelected = selectedCategory === category;
  const count = categoryProducts.length;
  return (
    <Card
      as="button"
      type="button"
      className={`tech-category-card ${isSelected ? "selected" : ""}`}
      aria-pressed={isSelected}
      onClick={() => onSelect(category)}>
      <span className="tech-category-photo">
        <img src={previewProduct.image} alt="" loading="lazy" decoding="async" />
      </span>
      <span className="tech-category-copy">
        <span className="tech-category-label"><Icon size={16} aria-hidden="true" /> <strong>{category}</strong></span>
        <span className="tech-category-count">{count} {count === 1 ? "product" : "products"}</span>
      </span>
      <ArrowRight className="tech-category-arrow" size={17} aria-hidden="true" />
    </Card>
  );
}

function Home({
  products,
  onAddToCart,
  cart,
  cartCount,
  favorites,
  onToggleFavorite,
}) {
  const [search, setSearch] = useState("");

  const [filters, setFilters] = useState({
    category: "All",
    brand: "All",
    stock: "All",
  });

  const [sortOption, setSortOption] = useState("default");
  const [showFilters, setShowFilters] = useState(false);
  const categories = [...new Set(products.map(product => product.category))];
  const featuredProduct =
    products.find((product) => product.isFeatured) ?? products[0];

  const filteredProducts = filterProducts(products, search, filters);
  const sortedProducts = sortProducts(filteredProducts, sortOption);

  const hasActiveFilters =
    search.trim() !== "" ||
    filters.category !== "All" ||
    filters.brand !== "All" ||
    filters.stock !== "All";

  function selectCategory(category) {
    setFilters((previous) => ({ ...previous, category }));
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
  }

  const resetFilters = () => {
    setSearch("");
    setFilters({ category: "All", brand: "All", stock: "All" });
    setSortOption("default");
  };

  return (
    <>
      <AppNavbar cartCount={cartCount} />

      <main>
        <Container fluid className="storefront px-0">
          <section className="hero" aria-labelledby="hero-heading">
            <div className="hero-copy-block">
              <span className="eyebrow">THE ELECTROMART COLLECTION</span>
              <h1 id="hero-heading">
                Power your <em>everyday.</em>
              </h1>
              <p className="hero-copy">
                Discover the right tech for the way you work, create, play and stay connected.
              </p>
              <a className="button-primary" href="#catalog">
                Shop all devices
                <ArrowRight aria-hidden="true" />
              </a>
            </div>
            {featuredProduct && <Link to={`/product/${featuredProduct.id}`} className="hero-visual" aria-label={`View ${featuredProduct.name}`}>
              <img
                src={featuredProduct.image}
                alt={`${featuredProduct.name}, one of this week's featured picks`}
                fetchPriority="high"
                decoding="async"
              />
              <div className="hero-note">
                <span>Featured pick</span>
                <strong>{featuredProduct.name}</strong>
                <span className="hero-feature-price">₹{featuredProduct.price.toLocaleString("en-IN")} <ArrowRight size={16} aria-hidden="true" /></span>
              </div>
            </Link>}
          </section>

          <section className="tech-categories" aria-labelledby="category-heading">
            <div className="tech-category-heading"><div><span className="eyebrow">FIND YOUR TECH</span><h2 id="category-heading">Shop by category</h2></div><Button variant="link" onClick={resetFilters}>View all devices <ArrowRight size={16} aria-hidden="true" /></Button></div>
            <div className="tech-category-grid">
              {categories.map((category) => (
                <CategoryCard
                  key={category}
                  category={category}
                  products={products}
                  selectedCategory={filters.category}
                  onSelect={selectCategory}
                />
              ))}
            </div>
          </section>

          <section className="benefit-strip" aria-label="Shopping highlights">
            <div className="benefit">
              <ShieldCheck aria-hidden="true" />
              <span>Clear, honest product details</span>
            </div>
            <div className="benefit">
              <Package aria-hidden="true" />
              <span>Know what's in stock</span>
            </div>
            <div className="benefit">
              <Sparkles aria-hidden="true" />
              <span>Find a fit for your everyday</span>
            </div>
          </section>

          <section id="catalog" className="catalog" aria-labelledby="catalog-heading">
            <div className="section-heading">
              <div>
                <span className="eyebrow">THE DEVICE CATALOG</span>
                <h2 id="catalog-heading">Explore all devices</h2>
              </div>
              <p>Find the perfect fit by brand, category and availability.</p>
            </div>

            <div className="catalog-tools">
              <div className="tech-search-row">
                <SearchBar search={search} onSearchChange={setSearch} />
                <Button variant="outline-primary" onClick={() => setShowFilters(!showFilters)} aria-expanded={showFilters} aria-controls="tech-filter-panel"><SlidersHorizontal size={17} aria-hidden="true" /> Filters</Button>
                {hasActiveFilters && <Button variant="link" onClick={resetFilters}>Clear filters</Button>}
              </div>
              <Collapse in={showFilters}><div id="tech-filter-panel"><FilterPanel filters={filters} onFilterChange={setFilters} products={products} /></div></Collapse>
            </div>

            <div className="results-toolbar">
              <span aria-live="polite">
                Showing <strong>{sortedProducts.length}</strong> of{" "}
                <strong>{products.length}</strong> products
              </span>
              <SortDropdown
                sortOption={sortOption}
                onSortChange={setSortOption}
              />
            </div>

            {sortedProducts.length > 0 ? (
              <ProductList
                products={sortedProducts}
                onAddToCart={onAddToCart}
                cart={cart}
                favorites={favorites}
                onToggleFavorite={onToggleFavorite}
              />
            ) : (
              <div className="empty-results">
                <h3>No products found</h3>
                <p>Try a different search or clear your filters to start over.</p>
                {hasActiveFilters && (
                  <button
                    type="button"
                    className="button-primary"
                    onClick={resetFilters}>
                    Clear search and filters
                  </button>
                )}
              </div>
            )}
          </section>
        </Container>
      </main>

      <footer className="store-footer">
        ElectroMart — considered tech for everyday life.
      </footer>
    </>
  );
}

export default Home;
