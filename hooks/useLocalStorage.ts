'use client';

import { useEffect, useState } from 'react';

// RECEITA: localStorage em React com useState + useEffect.
// Usa-se como o useState, mas o valor fica guardado no localStorage e sobrevive a recarregar a página.
// Como no contador das aulas: um useEffect lê o valor guardado ao carregar a página e outro
// guarda-o sempre que o valor muda.
export function useLocalStorage<T>(chave: string, valorInicial: T) {
  // A. Gestão de Estados
  const [valor, setValor] = useState<T>(valorInicial);
  // Só se guarda depois de ler o valor guardado; senão o valor inicial apagava-o ao carregar a página.
  const [carregado, setCarregado] = useState(false);

  // F. Efeitos
  // 1. Ao carregar a página: lê o valor guardado (se existir).
  // O localStorage só existe no browser, por isso a leitura é feita num useEffect.
  /* eslint-disable react-hooks/set-state-in-effect -- padrão das aulas: ler o localStorage num useEffect */
  useEffect(() => {
    try {
      const guardado = localStorage.getItem(chave);

      if (guardado !== null) {
        setValor(JSON.parse(guardado) as T);
      }
    } catch (erro) {
      console.error(`Não foi possível ler o localStorage (${chave}).`, erro);
    }

    setCarregado(true);
  }, [chave]);
  /* eslint-enable react-hooks/set-state-in-effect */

  // 2. Sempre que o valor muda: guarda-o.
  useEffect(() => {
    if (!carregado) {
      return;
    }

    try {
      localStorage.setItem(chave, JSON.stringify(valor));
    } catch (erro) {
      console.error('Não foi possível guardar no localStorage.', erro);
    }
  }, [chave, valor, carregado]);

  return [valor, setValor] as const;
}
