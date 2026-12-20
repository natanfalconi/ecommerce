export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  price: number;
  previousPrice?: number;
  image: string;
  description: string;
  rating: number;
  reviews: number;
  color: string;
};

export const products: Product[] = [
  { id: "fone", slug: "fone-bluetooth-comfort", name: "Fone Bluetooth Comfort", category: "Tecnologia", categorySlug: "tecnologia", price: 189.9, previousPrice: 249.9, image: "photo-1505740420928-5e560c06d30e", description: "Som envolvente, conforto para o dia todo e bateria que acompanha sua rotina.", rating: 4.8, reviews: 328, color: "Areia" },
  { id: "tenis", slug: "tenis-casual-urban", name: "Tênis casual Urban", category: "Moda", categorySlug: "moda", price: 159.9, previousPrice: 199.9, image: "photo-1542291026-7eec264c27ff", description: "Leve e versátil, feito para combinar com seus planos de todos os dias.", rating: 4.7, reviews: 194, color: "Off-white" },
  { id: "skincare", slug: "kit-cuidados-faciais", name: "Kit de cuidados faciais", category: "Beleza", categorySlug: "beleza", price: 89.9, image: "photo-1608248543803-ba4f8c70ae0b", description: "Um ritual simples de cuidado com a pele, da limpeza à hidratação.", rating: 4.9, reviews: 87, color: "Âmbar" },
  { id: "garrafa", slug: "garrafa-termica-500ml", name: "Garrafa térmica 500 ml", category: "Casa e cozinha", categorySlug: "casa-cozinha", price: 69.9, image: "photo-1602143407151-7111542de6e8", description: "Sua bebida na temperatura ideal por mais tempo, onde você estiver.", rating: 4.6, reviews: 142, color: "Verde sálvia" },
  { id: "mercado", slug: "selecionados-do-mercado", name: "Seleção fresquinha da semana", category: "Supermercado", categorySlug: "supermercado", price: 42.5, image: "photo-1542838132-92c53300491e", description: "Uma seleção colorida de frutas e verduras para deixar sua semana mais gostosa.", rating: 4.9, reviews: 64, color: "Fresquinhos" },
  { id: "perfume", slug: "perfume-eau-de-parfum", name: "Eau de parfum Essência", category: "Beleza", categorySlug: "beleza", price: 119.9, image: "photo-1594035910387-fea47794261f", description: "Uma fragrância delicada para marcar presença do seu jeito.", rating: 4.8, reviews: 116, color: "Floral" },
  { id: "camisa", slug: "camisa-linho-leve", name: "Camisa de linho leve", category: "Moda", categorySlug: "moda", price: 129.9, image: "photo-1598033129183-c4f50c736f10", description: "Caimento confortável e tecido leve para acompanhar dias ensolarados.", rating: 4.5, reviews: 51, color: "Natural" },
  { id: "panela", slug: "panela-casa-essencial", name: "Panela Casa Essencial", category: "Casa e cozinha", categorySlug: "casa-cozinha", price: 99.9, image: "photo-1556911220-e15b29be8c8f", description: "Praticidade e beleza para preparar suas receitas favoritas.", rating: 4.7, reviews: 91, color: "Grafite" },
];

export const formatPrice = (price: number) => price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export const imageUrl = (id: string, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
export const findProduct = (slug: string) => products.find((product) => product.slug === slug);
