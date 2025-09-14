import { GetServerSideProps } from 'next';
import Link from 'next/link';
import { ArrowRight, Star, Truck, Shield, Headphones } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { ProductList } from '@/components/ProductList';
import { Product } from '@/types';
import { productService } from '@/services/productService';
import { ROUTES } from '@/constants/routes';

interface HomeProps {
  featuredProducts: Product[];
}

export default function Home({ featuredProducts }: HomeProps) {
  const features = [
    {
      icon: Truck,
      title: 'Free Shipping',
      description: 'Free shipping on orders over $50',
    },
    {
      icon: Shield,
      title: 'Secure Payment',
      description: '100% secure payment processing',
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Round-the-clock customer support',
    },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'ECommerce Platform',
    description: 'Modern ecommerce platform with amazing products at great prices',
    url: process.env.NEXT_PUBLIC_FRONTEND_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${process.env.NEXT_PUBLIC_FRONTEND_URL}/products?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <>
      <SEO
        title="ECommerce Platform - Modern Online Shopping"
        description="Discover amazing products at great prices. Fast shipping, secure checkout, and excellent customer service."
        canonical={process.env.NEXT_PUBLIC_FRONTEND_URL}
        jsonLd={jsonLd}
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="container-custom py-20">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
              Discover Amazing Products at Great Prices
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Shop the latest trends with fast shipping, secure checkout, and excellent customer service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href={ROUTES.PRODUCTS} className="btn-primary bg-white text-primary-600 hover:bg-gray-100 inline-flex items-center justify-center">
                Shop Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link href="/about" className="btn-outline border-white text-white hover:bg-white hover:text-primary-600 inline-flex items-center justify-center">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Products</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our handpicked selection of the best products, carefully chosen for quality and value.
            </p>
          </div>

          <ProductList products={featuredProducts} />

          <div className="text-center mt-12">
            <Link href={ROUTES.PRODUCTS} className="btn-primary inline-flex items-center">
              View All Products
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter and be the first to know about new products, exclusive deals, and special offers.
          </p>
          <form className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
            <button type="submit" className="btn-primary bg-primary-600 hover:bg-primary-700">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  try {
    // Fetch featured products on the server side for SEO
    const response = await productService.getProducts({ limit: 8 });
    const featuredProducts = response.success ? response.data?.data || [] : [];

    return {
      props: {
        featuredProducts,
      },
    };
  } catch (error) {
    console.error('Error fetching featured products:', error);
    return {
      props: {
        featuredProducts: [],
      },
    };
  }
};
