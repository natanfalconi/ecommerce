import Link from "next/link";
import { ArrowRight, SlidersHorizontal } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/products";

const labels: Record<string, string> = { todas: "Todas as categorias", supermercado: "Supermercado", moda: "Moda", beleza: "Beleza", tecnologia: "Tecnologia", "casa-cozinha": "Casa e cozinha", farmacia: "Farmácia", esporte: "Esporte", ofertas: "Ofertas", novidades: "Novidades", "lojas-oficiais": "Lojas oficiais", busca: "Resultados da busca" };
const intro: Record<string, string> = { supermercado: "Fresquinhos e selecionados para deixar sua rotina mais gostosa.", moda: "Peças e acessórios para expressar o seu jeito.", beleza: "Seu momento de cuidado começa com escolhas que combinam com você.", tecnologia: "Encontre novidades para conectar, criar e simplificar seus dias.", "casa-cozinha": "Pequenos detalhes que fazem sua casa ainda mais sua." };

export default async function CategoryPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ q?: string }> }) {
  const { slug } = await params;
  const { q } = await searchParams;
  const title = slug === "busca" && q ? `Resultados para “${q}”` : labels[slug] ?? "Descubra novidades";
  const filtered = slug === "todas" || slug === "ofertas" || slug === "novidades" || slug === "lojas-oficiais" || slug === "busca" ? products : products.filter((product) => product.categorySlug === slug);
  const shown = filtered.length ? filtered : products;
  return <div className="page-wrap interior-page"><nav className="breadcrumbs"><Link href="/">Início</Link><span>/</span><span>{title}</span></nav><section className={`category-banner banner-${slug}`}><div><div className="eyebrow">Explore o ecommerce</div><h1>{title}</h1><p>{intro[slug] ?? "Boas descobertas, escolhas especiais e aquele achado que estava faltando."}</p></div><span className="category-banner-mark">✳</span></section><div className="listing-toolbar"><div><h2>{shown.length} produtos</h2><span>Produtos selecionados para você</span></div><button className="filter-button"><SlidersHorizontal size={17} /> Filtrar e ordenar</button></div><div className="listing-layout"><aside className="filter-panel"><h3>Departamentos</h3>{Object.entries(labels).slice(0, 7).map(([key, value]) => <Link href={`/categoria/${key}`} key={key} className={slug === key ? "selected" : ""}>{value}<span>{products.filter((product) => key === "todas" || product.categorySlug === key).length || "–"}</span></Link>)}<h3 className="filter-price-title">Faixa de preço</h3><div className="price-inputs"><input aria-label="Preço mínimo" placeholder="R$ mín." /><span>—</span><input aria-label="Preço máximo" placeholder="R$ máx." /></div><button className="apply-filter">Aplicar</button></aside><div className="product-grid listing-products">{shown.map((product) => <ProductCard product={product} key={product.id} />)}</div></div><div className="listing-more"><span>Você viu todos os produtos desta seleção</span><ArrowRight size={16} /></div></div>;
}
