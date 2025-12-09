import { useState, useMemo } from 'react';
import { Header } from '@/components/layout/Header';
import { CartSheet } from '@/components/cart/CartSheet';
import { ProductGrid } from '@/components/products/ProductGrid';
import { SearchAndFilter } from '@/components/products/SearchAndFilter';
import { products, Category } from '@/data/products';

const Index = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, Infinity]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;

      const matchesPrice =
        product.price >= priceRange[0] && product.price <= priceRange[1];

      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [searchQuery, selectedCategory, priceRange]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <CartSheet />

      <main className="container px-4 py-8 md:px-6 md:py-12">
        {/* Hero Section */}
        <section className="mb-12 text-center animate-fade-in">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground tracking-tight">
            Curated Home Essentials
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Discover artisan-crafted furniture and decor that brings warmth and
            character to your space.
          </p>
        </section>

        {/* Search and Filters */}
        <section className="mb-8">
          <SearchAndFilter
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            priceRange={priceRange}
            onPriceRangeChange={setPriceRange}
          />
        </section>

        {/* Results count */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {filteredProducts.length} of {products.length} products
          </p>
        </div>

        {/* Product Grid */}
        <ProductGrid products={filteredProducts} />
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-8 mt-16">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-display text-xl font-semibold text-foreground">
              Maison
            </p>
            <p className="text-sm text-muted-foreground">
              © 2024 Maison. Crafted with care.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
