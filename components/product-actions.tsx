"use client";

import Link from "next/link";
import { Check, Heart, ShoppingCart } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/cart-provider";

export function ProductActions({ product }: { product: Product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const [saved, setSaved] = useState(false);
  const addProduct = () => { add(product); setAdded(true); window.setTimeout(() => setAdded(false), 1800); };
  return <div className="product-actions"><Button size="lg" className="add-cart-button" onClick={addProduct}>{added ? <><Check size={19} /> Adicionado ao carrinho</> : <><ShoppingCart size={19} /> Adicionar ao carrinho</>}</Button><Button variant="outline" size="lg" className="buy-now-button" asChild><Link href="/carrinho">Ver carrinho</Link></Button><button className={`detail-favorite ${saved ? "is-saved" : ""}`} aria-label={saved ? "Remover dos favoritos" : "Adicionar aos favoritos"} onClick={() => setSaved(!saved)}><Heart size={20} fill={saved ? "currentColor" : "none"} /></button></div>;
}
