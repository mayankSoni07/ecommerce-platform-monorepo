import { render, screen, fireEvent } from '@testing-library/react';
import { ProductCard } from '@/components/ProductCard';
import { useCartStore } from '@/store/useCartStore';

// Mock the cart store
jest.mock('@/store/useCartStore');
const mockUseCartStore = useCartStore as jest.MockedFunction<typeof useCartStore>;

// Mock Next.js router
jest.mock('next/router', () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}));

const mockProduct = {
  _id: '1',
  name: 'Test Product',
  description: 'A test product',
  price: 99.99,
  originalPrice: 129.99,
  category: 'electronics',
  images: ['https://example.com/image.jpg'],
  stockQuantity: 10,
  rating: 4.5,
  reviewCount: 100,
  slug: 'test-product',
  tags: ['test'],
  specifications: {},
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

describe('ProductCard', () => {
  const mockAddToCart = jest.fn();

  beforeEach(() => {
    mockUseCartStore.mockReturnValue({
      addToCart: mockAddToCart,
      items: [],
      isLoading: false,
      fetchCart: jest.fn(),
      updateQuantity: jest.fn(),
      removeFromCart: jest.fn(),
      clearCart: jest.fn(),
      hydrated: true,
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders product information correctly', () => {
    render(<ProductCard product={mockProduct} />);

    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('$99.99')).toBeInTheDocument();
    expect(screen.getByText('$129.99')).toBeInTheDocument();
    expect(screen.getByText('electronics')).toBeInTheDocument();
    expect(screen.getByText('100 reviews')).toBeInTheDocument();
  });

  it('shows discount badge when original price is higher', () => {
    render(<ProductCard product={mockProduct} />);
    
    expect(screen.getByText('23% OFF')).toBeInTheDocument();
  });

  it('shows in stock status', () => {
    render(<ProductCard product={mockProduct} />);
    
    expect(screen.getByText('In Stock')).toBeInTheDocument();
  });

  it('shows out of stock status when quantity is 0', () => {
    const outOfStockProduct = { ...mockProduct, stockQuantity: 0 };
    render(<ProductCard product={outOfStockProduct} />);
    
    expect(screen.getByText('Out of Stock')).toBeInTheDocument();
  });

  it('calls addToCart when Add to Cart button is clicked', () => {
    render(<ProductCard product={mockProduct} />);
    
    const addToCartButton = screen.getByText('Add to Cart');
    fireEvent.click(addToCartButton);
    
    expect(mockAddToCart).toHaveBeenCalledWith(mockProduct._id, 1);
  });

  it('disables Add to Cart button when out of stock', () => {
    const outOfStockProduct = { ...mockProduct, stockQuantity: 0 };
    render(<ProductCard product={outOfStockProduct} />);
    
    const addToCartButton = screen.getByText('Out of Stock');
    expect(addToCartButton).toBeDisabled();
  });

  it('renders star rating correctly', () => {
    render(<ProductCard product={mockProduct} />);
    
    // Should have 4 full stars and 1 half star for 4.5 rating
    const stars = screen.getAllByText('★');
    expect(stars).toHaveLength(4);
  });
});
