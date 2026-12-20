import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { CartView } from "@/components/cart-view";

export default function CartPage() {
  return <div className="page-wrap interior-page cart-page"><nav className="breadcrumbs"><Link href="/">Início</Link><span>/</span><span>Carrinho</span></nav><div className="cart-page-heading"><div className="eyebrow muted">Suas escolhas</div><h1>Meu carrinho</h1><p>Revise seus produtos antes de continuar.</p></div><CartView /></div>;
}
