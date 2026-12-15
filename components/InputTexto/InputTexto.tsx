'use client';

import { useState } from 'react';

// Lab 10 (Input): o texto escrito aparece logo por baixo do campo.
export default function InputTexto() {
  // A. Gestão de Estados
  const [texto, setTexto] = useState('');

  // G. Renderização
  return (
    <section aria-labelledby="titulo-texto" className="flex flex-col gap-2">
      <h3 id="titulo-texto">Texto</h3>
      <label htmlFor="texto">Escreva alguma coisa</label>
      {/* RECEITA: input controlado: value vem do estado e onChange atualiza o estado. */}
      <input
        id="texto"
        type="text"
        value={texto}
        onChange={(evento) => setTexto(evento.target.value)}
        className="rounded-md border bg-white px-3 py-2"
      />
      <p className="m-0" aria-live="polite">
        {texto ? `Escreveu: ${texto}` : 'Ainda não escreveu nada.'}
      </p>
    </section>
  );
}
