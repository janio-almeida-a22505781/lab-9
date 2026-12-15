import type { BuyRequest, BuyResponse } from '@/models/interfaces';

// A. Constantes
export const urlApi = 'https://deisishop.pw.deisi.ulusofona.pt';

// B. Funções utilitárias
// RECEITA: fetcher para o useSWR (lança erro se a resposta não for OK).
export async function fetcher(url: string) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`A API respondeu com o estado ${response.status}.`);
  }

  return response.json();
}

// RECEITA: fetch POST com JSON (method, headers, body: JSON.stringify).
export async function comprarProdutos(pedido: BuyRequest): Promise<BuyResponse> {
  const response = await fetch(`${urlApi}/buy`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(pedido),
  });
  const dados = await response.json();

  if (!response.ok) {
    throw new Error(dados.error || `A API respondeu com o estado ${response.status}.`);
  }

  return dados;
}

// A API devolve um caminho relativo para a imagem: junta-se o domínio para obter o link absoluto.
export function urlImagem(caminho: string) {
  return new URL(caminho, urlApi).href;
}

export function formatarPreco(preco: number | string) {
  return `${Number(preco).toFixed(2).replace('.', ',')} €`;
}

// A API não tem logótipos das categorias: usam-se os ficheiros de public/categorias.
export function logoCategoria(nome: string) {
  const logos: Record<string, string> = {
    'T-shirts': '/categorias/t-shirts.svg',
    Canecas: '/categorias/canecas.svg',
    Meias: '/categorias/meias.svg',
  };

  return logos[nome] ?? '/categorias/outras.svg';
}
