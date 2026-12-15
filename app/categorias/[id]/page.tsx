'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import useSWR from 'swr';
import ProdutoCard from '@/components/ProdutoCard/ProdutoCard';
import { fetcher, urlApi } from '@/lib/deisishop';
import type { Category, Product } from '@/models/interfaces';

// Lab 10 (Obter dados): produtos de uma categoria (rota /categorias/[id]).
export default function CategoriaPage() {
  // A. Gestão de Estados
  const { id } = useParams<{ id: string }>();

  // B. Fetch de Dados
  const categorias = useSWR<Category[]>(`${urlApi}/categories`, fetcher);
  const produtos = useSWR<Product[]>(`${urlApi}/products`, fetcher);

  // C. Transformação/processamento de Dados
  // Os produtos guardam o nome da categoria, por isso procura-se primeiro o nome pelo id.
  const categoria = categorias.data?.find((item) => String(item.id) === id);
  const produtosDaCategoria = produtos.data?.filter(
    (produto) => produto.category === categoria?.name,
  );
  const erro = categorias.error || produtos.error;
  const aCarregar = categorias.isLoading || produtos.isLoading;

  // G. Renderização
  return (
    <section aria-labelledby="titulo-categoria" className="flex flex-col gap-4">
      <h2 id="titulo-categoria">{categoria ? categoria.name : 'Categoria'}</h2>
      {aCarregar && <p role="status">A carregar produtos...</p>}
      {erro && (
        <p role="alert" className="font-bold text-red-700">
          Não foi possível carregar a categoria. Tente novamente mais tarde.
        </p>
      )}
      {categorias.data && !categoria && <p role="alert">Categoria não encontrada.</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {produtosDaCategoria?.map((produto) => (
          <ProdutoCard key={produto.id} produto={produto} />
        ))}
      </div>
      <Link href="/categorias" className="underline">
        ← Voltar às categorias
      </Link>
    </section>
  );
}
