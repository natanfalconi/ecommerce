"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, ShoppingCart, MapPin, UserRound, Menu, Percent, Shirt, Laptop, Store, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/cart-provider";

const navItems = [
  { label: "Ofertas", href: "/categoria/ofertas", icon: Percent },
  { label: "Supermercado", href: "/categoria/supermercado", icon: ShoppingCart },
  { label: "Moda", href: "/categoria/moda", icon: Shirt },
  { label: "Beleza", href: "/categoria/beleza", icon: Sparkles },
  { label: "Tecnologia", href: "/categoria/tecnologia", icon: Laptop },
  { label: "Lojas oficiais", href: "/categoria/lojas-oficiais", icon: Store },
];

export function SiteHeader() {
  const { lines, ready } = useCart();
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const submit = (event: React.FormEvent<HTMLFormElement>) => { event.preventDefault(); const q = search.trim(); if (q) window.location.href = `/categoria/busca?q=${encodeURIComponent(q)}`; };
  return <header className="site-header">
    <div className="announcement"><span className="truck-mark">↗</span> Comprou, chegou!</div>
    <div className="header-main page-wrap">
      <button aria-label="Abrir menu" className="mobile-menu icon-button" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <Link href="/" className="wordmark" aria-label="Ecommerce página inicial">ecommerce<span>⌣</span></Link>
      <button className="location-button"><MapPin size={19} /><span>Informe seu CEP</span><span className="tiny-chevron">⌄</span></button>
      <form className="search-form" onSubmit={submit} role="search"><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="O que você está procurando?" aria-label="Buscar produtos" /><Button size="icon" aria-label="Buscar"><Search size={19} /></Button></form>
      <button className="account-button"><UserRound size={21} /><span>Minha conta</span><span className="tiny-chevron">⌄</span></button>
      <Link href="/carrinho" className="cart-link"><span className="cart-icon-wrap"><ShoppingCart size={22} />{ready && count > 0 && <b className="cart-count">{count}</b>}</span><span>Carrinho</span></Link>
    </div>
    <nav className={`category-nav page-wrap ${menuOpen ? "is-open" : ""}`} aria-label="Categorias">
      <Link className="all-categories" href="/categoria/todas"><Menu size={18} /><span>Todas as categorias</span><span className="tiny-chevron">⌄</span></Link>
      <div className="nav-divider" />
      {navItems.map(({ label, href, icon: Icon }) => <Link key={label} href={href}><Icon size={19} className={label === "Ofertas" ? "offer-icon" : ""} />{label}</Link>)}
      <Link href="/categoria/novidades" className="nav-extra"><Sparkles size={18} /> Novidades</Link>
    </nav>
  </header>;
}
