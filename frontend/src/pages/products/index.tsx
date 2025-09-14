import { useState } from 'react';
import { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import { Filter, Grid, List, ChevronDown } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { ProductList } from '@/components/ProductList';
import { Product, ProductFilters, PaginatedResponse } from '@/types';
import { productService } from '@/services/productService';
import { PRODUCT_CATEGORIES, PAGINATION } from '@/constants';

interface ProductsPageProps {
  products: Product[];
  pagination: PaginatedResponse<Product>['pagination'];
  filters: ProductFilters;
}

export default function ProductsPage({ products, pagination, filters }: ProductsPageProps) {
  const router = useRouter();
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const handleFilterChange = (newFilters: Partial<ProductFilters>) => {
    const query = { ...router.query, ...newFilters, page: '1' };
    
    // Remove empty values
    Object.keys(query).forEach(key => {
      if (!query[key]) delete query[key];
    });

    router.push({
      pathname: router.pathname,
      query,
    });
  };

  const handlePageChange = (page: number) => {
    router.push({
      pathname: router.pathname,
      query: { ...router.query, page: page.toString() },
    });
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Products - ECommerce Platform',
    description: 'Browse our wide selection of quality products at great prices',
    url: `${process.env.NEXT_PUBLIC_FRONTEND_URL}/products`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: pagination.total,
      itemListElement: products.map((product, index) => ({
        '@type': 'Product',
        position: index + 1,
        name: product.name,
        description: product.description,
        image: product.images[0],
        offers: {
          '@type': 'Offer',
          price: product.price,
          priceCurrency: 'USD',
          availability: product.inStock ? 'InStock' : 'OutOfStock',
        },
      })),
    },
  };

  return (
    <>
      <SEO
        title="Products - ECommerce Platform"
        description="Browse our wide selection of quality products at great prices. Find electronics, clothing, books, and more with fast shipping."
        canonical={`${process.env.NEXT_PUBLIC_FRONTEND_URL}/products`}
        jsonLd={jsonLd}
      />

      <div className="container-custom py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Products</h1>
            <p className="text-gray-600">
              Showing {products.length} of {pagination.total} products
            </p>
          </div>

          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            {/* View Mode Toggle */}
            <div className="flex border border-gray-300 rounded-lg">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${viewMode === 'grid' ? 'bg-primary-600 text-white' : 'text-gray-600'}`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${viewMode === 'list' ? 'bg-primary-600 text-white' : 'text-gray-600'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>

            {/* Sort Dropdown */}
            <select
              value={filters.sortBy || 'name'}
              onChange={(e) => handleFilterChange({ sortBy: e.target.value as any })}
              className="input-field"
            >
              <option value="name">Sort by Name</option>
              <option value="price">Sort by Price</option>
              <option value="rating">Sort by Rating</option>
              <option value="createdAt">Sort by Newest</option>
            </select>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn-outline flex items-center"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filters
              <ChevronDown className={`w-4 h-4 ml-2 transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className={`lg:w-64 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Filters</h3>

              {/* Category Filter */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-2">Category</h4>
                <select
                  value={filters.category || ''}
                  onChange={(e) => handleFilterChange({ category: e.target.value || undefined })}
                  className="w-full input-field"
                >
                  <option value="">All Categories</option>
                  {PRODUCT_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-2">Price Range</h4>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.minPrice || ''}
                    onChange={(e) => handleFilterChange({ minPrice: e.target.value ? Number(e.target.value) : undefined })}
                    className="flex-1 input-field"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.maxPrice || ''}
                    onChange={(e) => handleFilterChange({ maxPrice: e.target.value ? Number(e.target.value) : undefined })}
                    className="flex-1 input-field"
                  />
                </div>
              </div>

              {/* In Stock Filter */}
              <div className="mb-6">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={filters.inStock || false}
                    onChange={(e) => handleFilterChange({ inStock: e.target.checked || undefined })}
                    className="mr-2"
                  />
                  <span className="text-sm text-gray-700">In Stock Only</span>
                </label>
              </div>

              {/* Rating Filter */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-2">Minimum Rating</h4>
                <select
                  value={filters.rating || ''}
                  onChange={(e) => handleFilterChange({ rating: e.target.value ? Number(e.target.value) : undefined })}
                  className="w-full input-field"
                >
                  <option value="">Any Rating</option>
                  <option value="4">4+ Stars</option>
                  <option value="3">3+ Stars</option>
                  <option value="2">2+ Stars</option>
                  <option value="1">1+ Stars</option>
                </select>
              </div>

              {/* Clear Filters */}
              <button
                onClick={() => router.push('/products')}
                className="w-full btn-secondary"
              >
                Clear All Filters
              </button>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            <ProductList products={products} />

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="flex justify-center items-center space-x-2 mt-8">
                <button
                  onClick={() => handlePageChange(pagination.page - 1)}
                  disabled={!pagination.hasPrev}
                  className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>

                {[...Array(pagination.pages)].map((_, i) => {
                  const page = i + 1;
                  return (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={`px-3 py-2 rounded-lg ${
                        page === pagination.page
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}

                <button
                  onClick={() => handlePageChange(pagination.page + 1)}
                  disabled={!pagination.hasNext}
                  className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async ({ query }) => {
  try {
    const filters: ProductFilters & { page?: number; limit?: number } = {
      category: query.category as string,
      minPrice: query.minPrice ? Number(query.minPrice) : undefined,
      maxPrice: query.maxPrice ? Number(query.maxPrice) : undefined,
      inStock: query.inStock === 'true' ? true : undefined,
      rating: query.rating ? Number(query.rating) : undefined,
      q: query.q as string,
      sortBy: query.sortBy as any,
      sortOrder: query.sortOrder as any,
      page: query.page ? Number(query.page) : PAGINATION.DEFAULT_PAGE,
      limit: query.limit ? Number(query.limit) : PAGINATION.DEFAULT_LIMIT,
    };

    // Remove undefined values
    Object.keys(filters).forEach(key => {
      if (filters[key as keyof typeof filters] === undefined) {
        delete filters[key as keyof typeof filters];
      }
    });

    const response = await productService.getProducts(filters);
    
    if (response.success && response.data) {
      return {
        props: {
          products: response.data.data,
          pagination: response.data.pagination,
          filters,
        },
      };
    }

    return {
      props: {
        products: [],
        pagination: {
          page: 1,
          limit: PAGINATION.DEFAULT_LIMIT,
          total: 0,
          pages: 0,
          hasNext: false,
          hasPrev: false,
        },
        filters,
      },
    };
  } catch (error) {
    console.error('Error fetching products:', error);
    return {
      props: {
        products: [],
        pagination: {
          page: 1,
          limit: PAGINATION.DEFAULT_LIMIT,
          total: 0,
          pages: 0,
          hasNext: false,
          hasPrev: false,
        },
        filters: {},
      },
    };
  }
};
