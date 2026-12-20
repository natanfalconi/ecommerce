"use client";

import { Heart } from "lucide-react";
import { useState } from "react";

export function FavoriteButton() {
  const [saved, setSaved] = useState(false);
  return <button aria-label={saved ? "Remover dos favoritos" : "Adicionar aos favoritos"} aria-pressed={saved} className={`favorite-button ${saved ? "is-saved" : ""}`} onClick={() => setSaved(!saved)}><Heart size={18} fill={saved ? "currentColor" : "none"} /></button>;
}
