// components/ProductCard.tsx
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/data/products';

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  return (
    <Link href={`/products/${product.slug}`} className="group">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col">
        <div className="relative h-64 bg-gray-100">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {discount > 0 && (
            <div className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              -{discount}%
            </div>
          )}
        </div>

        <div className="p-5 flex-1 flex flex-col">
          <p className="text-sm text-gray-500">{product.brand}</p>
          <h3 className="font-semibold text-lg mt-1 line-clamp-2">{product.name}</h3>

          <div className="mt-auto pt-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold">{product.price.toLocaleString('ru-RU')} ₽</span>
              {product.oldPrice && (
                <span className="text-gray-400 line-through text-sm">
                  {product.oldPrice.toLocaleString('ru-RU')} ₽
                </span>
              )}
            </div>

            <div className="flex items-center gap-1 text-sm mt-2">
              <span>★</span>
              <span>{product.rating}</span>
              <span className="text-gray-400">({product.reviewsCount})</span>
            </div>

            {!product.inStock && (
              <p className="text-red-500 text-sm mt-2">Нет в наличии</p>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}