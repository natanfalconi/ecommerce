"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Product } from "@/lib/products";

type CartLine = { product: Product; quantity: number };
type CartContextValue = { lines: CartLine[]; add: (product: Product) => void; setQuantity: (id: string, quantity: number) => void; remove: (id: string) => void; ready: boolean };
const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "ecommerce-cart-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { const saved = localStorage.getItem(STORAGE_KEY); if (saved) setLines(JSON.parse(saved) as CartLine[]); } catch { /* Ignore invalid local cart data. */ }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(lines)); }, [lines, ready]);
  const value = useMemo<CartContextValue>(() => ({
    lines,
    add: (product) => setLines((current) => current.some((line) => line.product.id === product.id) ? current.map((line) => line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line) : [...current, { product, quantity: 1 }]),
    setQuantity: (id, quantity) => setLines((current) => quantity < 1 ? current.filter((line) => line.product.id !== id) : current.map((line) => line.product.id === id ? { ...line, quantity } : line)),
    remove: (id) => setLines((current) => current.filter((line) => line.product.id !== id)),
    ready,
  }), [lines, ready]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart precisa estar dentro de CartProvider.");
  return context;
}
