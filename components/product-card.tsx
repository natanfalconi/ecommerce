import Link from "next/link";
import { Star, ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/products";
import { formatPrice, imageUrl } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { OptimizedImage } from "@/components/optimized-image";
import { FavoriteButton } from "@/components/favorite-button";

export function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  return <article className={`product-card ${compact ? "compact" : ""}`}>
    <div className="product-image-wrap"><Link href={`/produto/${product.slug}`} aria-label={`Ver ${product.name}`}><OptimizedImage src={imageUrl(product.image, 700)} alt={product.name} width={700} height={700} loading="lazy" /></Link>{product.previousPrice && <span className="discount-badge">-24%</span>}<FavoriteButton /></div>
    <div className="product-info"><div className="product-category">{product.category}</div><Link href={`/produto/${product.slug}`} className="product-name">{product.name}</Link><div className="product-rating"><Star size={14} fill="currentColor" /> {product.rating} <span>({product.reviews})</span></div><div className="price-block"><strong>{formatPrice(product.price)}</strong><span>em até 10x de {formatPrice(product.price / 10)}</span></div><Button variant="outline" className="product-button" asChild><Link href={`/produto/${product.slug}`}>Ver produto <ArrowUpRight size={16} /></Link></Button></div>
  </article>;
}
