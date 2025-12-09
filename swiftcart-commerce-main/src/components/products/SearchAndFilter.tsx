import { Search, SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { categories, Category } from '@/data/products';
import { cn } from '@/lib/utils';

interface SearchAndFilterProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: Category;
  onCategoryChange: (category: Category) => void;
  priceRange: [number, number];
  onPriceRangeChange: (range: [number, number]) => void;
}

const priceRanges: { label: string; range: [number, number] }[] = [
  { label: 'All Prices', range: [0, Infinity] },
  { label: 'Under ₹500', range: [0, 500] },
  { label: '₹500 - ₹2,000', range: [500, 2000] },
  { label: '₹2,000 - ₹5,000', range: [2000, 5000] },
  { label: '₹5,000+', range: [5000, Infinity] },
];

export function SearchAndFilter({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
}: SearchAndFilterProps) {
  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-11 pr-10"
        />
        {searchQuery && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
            onClick={() => onSearchChange('')}
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Category Filter */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">Categories</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Badge
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              className={cn(
                'cursor-pointer transition-all duration-200 hover:scale-105',
                selectedCategory === category && 'shadow-soft'
              )}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </Badge>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="space-y-3">
        <span className="text-sm font-medium text-foreground">Price Range</span>
        <div className="flex flex-wrap gap-2">
          {priceRanges.map(({ label, range }) => (
            <Badge
              key={label}
              variant={
                priceRange[0] === range[0] && priceRange[1] === range[1]
                  ? 'default'
                  : 'outline'
              }
              className={cn(
                'cursor-pointer transition-all duration-200 hover:scale-105',
                priceRange[0] === range[0] &&
                  priceRange[1] === range[1] &&
                  'shadow-soft'
              )}
              onClick={() => onPriceRangeChange(range)}
            >
              {label}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
