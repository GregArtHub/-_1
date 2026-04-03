// app/page.tsx
import { products, categories } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <h1 className="text-4xl font-bold text-gray-900">Наша Витрина</h1>
          <p className="text-gray-600 mt-2">Лучшие товары по лучшим ценам</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* Фильтры по категориям */}
        <div className="flex gap-3 mb-10 flex-wrap">
          {categories.map((cat) => (
            <Link
              key={cat}
              href={`?category=${cat}`}
              className="px-6 py-2 bg-white rounded-full shadow-sm hover:bg-gray-100 transition"
            >
              {cat}
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
    </div>
  );
}