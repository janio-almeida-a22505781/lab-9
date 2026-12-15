'use client';

import { useEffect, useState } from 'react';

// Lab 10: relógio com a hora atual, atualizada de segundo a segundo (usado no rodapé).
export default function Relogio() {
  // A. Gestão de Estados
  // Começa vazio para o servidor e o browser mostrarem o mesmo HTML ao carregar a página.
  const [agora, setAgora] = useState<Date | null>(null);

  // F. Efeitos
  // RECEITA: setInterval dentro de useEffect (e clearInterval na limpeza).
  useEffect(() => {
    const atualizar = () => setAgora(new Date());
    const arranque = setTimeout(atualizar, 0);
    const intervalo = setInterval(atualizar, 1000);

    return () => {
      clearTimeout(arranque);
      clearInterval(intervalo);
    };
  }, []);

  // G. Renderização
  return (
    <time dateTime={agora?.toISOString()} aria-label="Hora atual">
      {agora ? agora.toLocaleTimeString('pt-PT') : '--:--:--'}
    </time>
  );
}
