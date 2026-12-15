import { type PublicProduct } from '@booth/shared';

import { type Cart } from '../../cart/use-cart';
import { ProductCard } from './product-card';

interface ProductSectionProps {
  id: string;
  title: string;
  products: PublicProduct[];
  cart: Cart;
  onOpen: (product: PublicProduct) => void;
}

/** A category: heading plus its product grid, visible right away. */
export function ProductSection({ id, title, products, cart, onOpen }: ProductSectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20">
      <h2 id={`${id}-title`} className="mb-3 text-lg font-bold tracking-tight">
        {title}
      </h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} cart={cart} onOpen={onOpen} />
        ))}
      </div>
    </section>
  );
}
