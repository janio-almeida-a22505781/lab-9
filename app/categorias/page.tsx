'use client';

import Image from 'next/image';
import Link from 'next/link';
import useSWR from 'swr';
import { fetcher, logoCategoria, urlApi } from '@/lib/deisishop';
import type { Category } from '@/models/interfaces';

// Lab 10 (Obter dados): lista das categorias da DEISI Shop, cada uma com o seu logótipo.
export default function CategoriasPage() {
  // B. Fetch de Dados
  const { data, error, isLoading } = useSWR<Category[]>(`${urlApi}/categories`, fetcher);

  // G. Renderização
  return (
    <section aria-labelledby="titulo-categorias">
      <h2 id="titulo-categorias">Categorias</h2>
      {isLoading && <p role="status">A carregar categorias...</p>}
      {error && (
        <p role="alert" className="font-bold text-red-700">
          Não foi possível carregar as categorias. Tente novamente mais tarde.
        </p>
      )}
      <ul className="m-0 mt-4 grid list-none gap-4 sm:grid-cols-3">
        {data?.map((categoria) => (
          <li key={categoria.id} className="mt-0">
            <Link
              href={`/categorias/${categoria.id}`}
              className="flex flex-col items-center gap-2 rounded-xl bg-white p-4 shadow hover:bg-blue-50"
            >
              <Image src={logoCategoria(categoria.name)} alt="" width={96} height={96} />
              <span className="font-bold">{categoria.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
