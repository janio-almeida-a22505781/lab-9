'use client';

import { useState } from 'react';

// A. Dados
const caracteristicas = [
  'JSX: HTML dentro do JavaScript',
  'Componentes: blocos de interface reutilizáveis',
  'Props: os mesmos componentes com dados diferentes',
  'Roteamento automático e rotas de API',
  'Hooks: useState, useEffect e useSWR',
  'Renderização rápida e SEO',
  'TypeScript: tipos que evitam erros',
  'Comunidade ativa',
];

export default function CaracteristicasPage() {
  // A. Gestão de Estados
  const [favoritas, setFavoritas] = useState<string[]>([]);

  // E. Handlers
  // Evento à escolha (Lab 9): clicar numa característica marca-a ou desmarca-a como favorita.
  function alternarFavorita(caracteristica: string) {
    setFavoritas((anteriores) =>
      anteriores.includes(caracteristica)
        ? anteriores.filter((item) => item !== caracteristica)
        : [...anteriores, caracteristica],
    );
  }

  // G. Renderização
  return (
    <section aria-labelledby="titulo-caracteristicas">
      <h2 id="titulo-caracteristicas">Características do React e Next.js</h2>
      <ul>
        {/* RECEITA: renderizar uma lista com map (e `key` em cada item). */}
        {caracteristicas.map((caracteristica) => (
          <li key={caracteristica}>
            <button
              type="button"
              aria-pressed={favoritas.includes(caracteristica)}
              onClick={() => alternarFavorita(caracteristica)}
              className="text-left hover:underline"
            >
              {favoritas.includes(caracteristica) ? '⭐' : '☆'} {caracteristica}
            </button>
          </li>
        ))}
      </ul>
      <p>
        Favoritas: {favoritas.length} de {caracteristicas.length}
      </p>
    </section>
  );
}
