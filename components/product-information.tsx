import { MessageSquareText, Star } from "lucide-react";
import type { Product } from "@/lib/products";
import { ReviewForm } from "@/components/review-form";

const specifications: Record<string, { label: string; value: string }[]> = {
  Tecnologia: [
    { label: "Tipo de conexão", value: "Bluetooth" },
    { label: "Cor", value: "Areia" },
    { label: "Conteúdo da embalagem", value: "1 produto e guia de uso" },
    { label: "Garantia", value: "90 dias" },
  ],
  Moda: [
    { label: "Material", value: "Materiais selecionados" },
    { label: "Cor", value: "Off-white" },
    { label: "Estilo", value: "Casual" },
    { label: "Cuidados", value: "Limpar conforme instruções da etiqueta" },
  ],
  Beleza: [
    { label: "Tipo de pele", value: "Todos os tipos" },
    { label: "Conteúdo", value: "Kit com produtos para rotina facial" },
    { label: "Uso", value: "Conforme instruções da embalagem" },
    { label: "Origem", value: "Produto selecionado" },
  ],
  "Casa e cozinha": [
    { label: "Capacidade", value: "500 ml" },
    { label: "Material", value: "Aço inoxidável" },
    { label: "Cor", value: "Verde sálvia" },
    { label: "Cuidados", value: "Lavar antes do primeiro uso" },
  ],
};

const reviews = [
  { name: "Mariana R.", date: "há 2 semanas", title: "Adorei a escolha", text: "Chegou direitinho e correspondeu ao que eu esperava. Gostei bastante da qualidade e do cuidado nos detalhes." },
  { name: "Lucas M.", date: "há 1 mês", title: "Muito bom para o dia a dia", text: "Produto prático e bonito. Foi fácil encontrar e comprar, e estou usando bastante desde que chegou." },
  { name: "Camila S.", date: "há 2 meses", title: "Recomendo", text: "Boa experiência no geral. O produto tem ótimo custo benefício e veio bem embalado." },
];

function Stars({ value }: { value: number }) {
  return <span className="review-stars" aria-label={`${value} de 5 estrelas`}>{Array.from({ length: 5 }, (_, index) => <Star key={index} size={15} fill={index < Math.round(value) ? "currentColor" : "none"} />)}</span>;
}

export function ProductInformation({ product }: { product: Product }) {
  const specs = specifications[product.category] ?? [
    { label: "Categoria", value: product.category },
    { label: "Cor ou variação", value: product.color },
    { label: "Conteúdo", value: "1 produto" },
    { label: "Cuidados", value: "Consulte as instruções da embalagem" },
  ];

  return <section className="product-information" aria-label="Informações e avaliações do produto">
    <div className="information-heading"><div><div className="eyebrow muted">Saiba mais antes de escolher</div><h2>Informações do produto</h2></div><a href="#avaliacoes" className="information-jump"><MessageSquareText size={16} /> Ver avaliações</a></div>
    <div id="informacoes" className="information-panel"><div className="information-copy"><h3>Sobre este produto</h3><p>{product.description}</p><p>Pensado para acompanhar sua rotina com conforto e praticidade. Confira os detalhes e escolha o que faz mais sentido para você.</p></div><div className="specification-list"><h3>Detalhes e especificações</h3>{specs.map((item) => <div className="spec-row" key={item.label}><span>{item.label}</span><b>{item.value}</b></div>)}</div></div>
    <section id="avaliacoes" className="reviews-section"><div className="information-heading"><div><div className="eyebrow muted">Experiências de quem escolheu</div><h2>Avaliações dos clientes</h2></div><ReviewForm /></div><p className="reviews-prototype-note">Avaliações demonstrativas para este protótipo visual.</p><div className="reviews-layout"><div className="rating-overview"><div className="rating-score">{product.rating.toFixed(1).replace(".", ",")}</div><Stars value={product.rating} /><span className="rating-total">Baseado em {product.reviews} avaliações</span><div className="rating-bars">{[5, 4, 3, 2, 1].map((stars, index) => <div className="rating-bar-row" key={stars}><span>{stars} <Star size={11} fill="currentColor" /></span><div><i style={{ width: `${[76, 16, 5, 2, 1][index]}%` }} /></div><small>{[76, 16, 5, 2, 1][index]}%</small></div>)}</div></div><div className="review-list">{reviews.map((review, index) => <article className="review-card" key={review.name}><div className="review-card-top"><div className="review-avatar">{review.name.slice(0, 1)}</div><div><b>{review.name}</b><span>{review.date}</span></div><Stars value={index === 1 ? 4 : 5} /></div><h3>{review.title}</h3><p>{review.text}</p><span className="verified-review">Compra verificada</span></article>)}</div></div></section>
  </section>;
}
