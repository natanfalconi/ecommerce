import Link from "next/link";
import { Headphones, Instagram } from "lucide-react";

export function SiteFooter() {
  return <footer className="site-footer"><div className="page-wrap footer-top"><Link href="/" className="wordmark footer-logo">ecommerce<span>⌣</span></Link><div className="footer-links"><Link href="/categoria/ajuda">Ajuda</Link><Link href="/carrinho">Meus pedidos</Link><Link href="/categoria/lojas-oficiais">Lojas oficiais</Link><Link href="/categoria/privacidade">Privacidade</Link></div><div className="footer-contact"><Headphones size={18} /> Precisa de ajuda?</div></div><div className="page-wrap footer-bottom"><span>Um lugar para encontrar o que você precisa.</span><span>Conceito visual · Produtos e preços ilustrativos</span></div></footer>;
}
