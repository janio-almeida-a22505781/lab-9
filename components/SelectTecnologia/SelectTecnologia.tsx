'use client';

import { useState } from 'react';
import tecnologias from '@/app/data/tecnologias.json';

// Lab 10 (Input): seletor com a lista de tecnologias.
export default function SelectTecnologia() {
  // A. Gestão de Estados
  const [escolhida, setEscolhida] = useState('');

  // G. Renderização
  return (
    <section aria-labelledby="titulo-seletor" className="flex flex-col gap-2">
      <h3 id="titulo-seletor">Seletor</h3>
      <label htmlFor="tecnologia">Escolha uma tecnologia</label>
      <select
        id="tecnologia"
        value={escolhida}
        onChange={(evento) => setEscolhida(evento.target.value)}
        className="rounded-md border bg-white px-3 py-2"
      >
        <option value="">-- Escolha --</option>
        {tecnologias.map((tecnologia) => (
          <option key={tecnologia.id} value={tecnologia.title}>
            {tecnologia.title}
          </option>
        ))}
      </select>
      <p className="m-0" aria-live="polite">
        {escolhida ? `Escolheu: ${escolhida}` : 'Ainda não escolheu nenhuma tecnologia.'}
      </p>
    </section>
  );
}
