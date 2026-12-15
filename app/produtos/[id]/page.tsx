'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import useSWR from 'swr';
import ProdutoDetalhe from '@/components/ProdutoDetalhe/ProdutoDetalhe';
import { fetcher, urlApi } from '@/lib/deisishop';
import type { Product } from '@/models/interfaces';

// Rota dinâmica /produtos/[id] (Lab 11): o `id` vem do endereço, lido com useParams.
export default function ProdutoPage() {
  // A. Gestão de Estados
  const { id } = useParams<{ id: string }>();

  // B. Fetch de Dados
  // GET /products/{id}
  const { data, error, isLoading } = useSWR<Product>(`${urlApi}/products/${id}`, fetcher);

  // G. Renderização
  return (
    <section aria-labelledby="titulo-produto" className="flex flex-col gap-4">
      <h2 id="titulo-produto">Produto</h2>
      {isLoading && <p role="status">A carregar produto...</p>}
      {error && (
        <p role="alert" className="font-bold text-red-700">
          Não foi possível carregar o produto. Confirme se existe e tente novamente.
        </p>
      )}
      {data && <ProdutoDetalhe produto={data} />}
      <Link href="/produtos" className="underline">
        ← Voltar à lista de produtos
      </Link>
    </section>
  );
}
