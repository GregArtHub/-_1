// app/products/[slug]/page.tsx
import { products } from '@/data/products';
import Image from 'next/image';
import { notFound } from 'next/navigation';

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = products.find(p => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Галерея */}
        <div>
          <div className="relative aspect-square bg-gray-100 rounded-3xl overflow-hidden">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-4 mt-6">
              {product.images.slice(1).map((img, i) => (
                <div key={i} className="relative w-24 h-24 rounded-xl overflow-hidden border-2 border-gray-200">
                  <Image src={img} alt="" fill className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Информация */}
        <div>
          <div className="flex items-center gap-3">
            <span className="text-sm px-4 py-1 bg-gray-100 rounded-full">{product.brand}</span>
            <span className="text-sm px-4 py-1 bg-gray-100 rounded-full">{product.category}</span>
          </div>

          <h1 className="text-4xl font-bold mt-6">{product.name}</h1>

          <div className="flex items-center gap-4 mt-6">
            <div className="text-5xl font-bold">{product.price.toLocaleString('ru-RU')} ₽</div>
            {product.oldPrice && (
              <div className="text-2xl text-gray-400 line-through">
                {product.oldPrice.toLocaleString('ru-RU')} ₽
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 mt-4">
            <span className="text-yellow-500 text-xl">★</span>
            <span className="font-medium">{product.rating}</span>
            <span className="text-gray-500">({product.reviewsCount} отзывов)</span>
          </div>

          <p className="mt-8 text-gray-600 leading-relaxed">{product.description}</p>

          {/* Характеристики */}
          <div className="mt-10">
            <h3 className="font-semibold text-lg mb-4">Характеристики</h3>
            <div className="grid grid-cols-1 gap-3">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between py-3 border-b">
                  <span className="text-gray-500">{key}</span>
                  <span className="font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            className={`mt-10 w-full py-4 rounded-2xl text-lg font-semibold transition ${
              product.inStock
                ? 'bg-black text-white hover:bg-gray-800'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
            disabled={!product.inStock}
          >
            {product.inStock ? 'Добавить в корзину' : 'Нет в наличии'}
          </button>
        </div>
      </div>
    </div>
  );
}