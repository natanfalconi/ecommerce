"use client";

import { Star } from "lucide-react";
import { useState, type FormEvent } from "react";

export function ReviewForm() {
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSent(true); setOpen(false); };
  return <div className="review-form-wrap"><button className="write-review-button" type="button" onClick={() => { setOpen(!open); setSent(false); }}>{open ? "Fechar formulário" : "Escrever avaliação"}</button>{sent && <span className="review-form-success" role="status">Obrigado! Sua avaliação foi registrada neste protótipo.</span>}{open && <form className="review-form" onSubmit={submit}><h3>Conte como foi sua experiência</h3><label>Sua nota</label><div className="review-rating-picker">{[1, 2, 3, 4, 5].map((value) => <button key={value} type="button" aria-label={`${value} estrelas`} aria-pressed={rating === value} onClick={() => setRating(value)}><Star size={21} fill={value <= rating ? "currentColor" : "none"} /></button>)}</div><label htmlFor="reviewer-name">Seu nome</label><input id="reviewer-name" name="name" placeholder="Como podemos te chamar?" required /><label htmlFor="review-text">Sua avaliação</label><textarea id="review-text" name="review" placeholder="O que você achou do produto?" rows={4} required /><button className="submit-review-button" type="submit">Enviar avaliação</button></form>}</div>;
}
