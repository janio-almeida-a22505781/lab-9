'use client';

import { useCallback, useMemo, useSyncExternalStore } from 'react';

// Evento próprio para avisar os componentes da mesma página quando o localStorage muda
// (o evento "storage" do browser só dispara noutros separadores).
const eventoAlteracao = 'local-storage-alterado';

function subscrever(aoAlterar: () => void) {
  window.addEventListener('storage', aoAlterar);
  window.addEventListener(eventoAlteracao, aoAlterar);

  return () => {
    window.removeEventListener('storage', aoAlterar);
    window.removeEventListener(eventoAlteracao, aoAlterar);
  };
}

function lerTexto(chave: string) {
  try {
    return localStorage.getItem(chave);
  } catch (erro) {
    console.error('Não foi possível ler o localStorage.', erro);
    return null;
  }
}

// RECEITA: localStorage em React com JSON.
// Funciona como o useState, mas o valor fica guardado e sobrevive a recarregar a página.
// Usa o useSyncExternalStore para ler o localStorage sem dar diferenças entre o servidor
// (onde não existe localStorage) e o browser.
export function useLocalStorage<T>(chave: string, valorInicial: T) {
  const textoInicial = JSON.stringify(valorInicial);
  const texto = useSyncExternalStore(
    subscrever,
    () => lerTexto(chave),
    () => null,
  );

  const valor = useMemo<T>(() => {
    try {
      return JSON.parse(texto ?? textoInicial) as T;
    } catch (erro) {
      console.error(`Valor inválido no localStorage (${chave}).`, erro);
      return JSON.parse(textoInicial) as T;
    }
  }, [chave, texto, textoInicial]);

  const definirValor = useCallback(
    (novoValor: T | ((anterior: T) => T)) => {
      let atual: T;

      try {
        atual = JSON.parse(lerTexto(chave) ?? textoInicial) as T;
      } catch {
        atual = JSON.parse(textoInicial) as T;
      }

      const proximo =
        typeof novoValor === 'function' ? (novoValor as (a: T) => T)(atual) : novoValor;

      try {
        localStorage.setItem(chave, JSON.stringify(proximo));
      } catch (erro) {
        console.error('Não foi possível guardar no localStorage.', erro);
        return;
      }

      window.dispatchEvent(new Event(eventoAlteracao));
    },
    [chave, textoInicial],
  );

  return [valor, definirValor] as const;
}
