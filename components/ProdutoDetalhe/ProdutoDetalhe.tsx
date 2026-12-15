import Image from 'next/image';
import { formatarPreco, urlImagem } from '@/lib/deisishop';
import type { Product } from '@/models/interfaces';

interface ProdutoDetalheProps {
  produto: Product;
}

// Lab 11: todos os detalhes de um produto (usado na página /produtos/[id] e no modal).
export default function ProdutoDetalhe({ produto }: ProdutoDetalheProps) {
  // G. Renderização
  return (
    <article className="flex flex-col items-center gap-2 rounded-xl bg-white p-4 text-center">
      <Image
        src={urlImagem(produto.image)}
        alt={produto.title}
        width={240}
        height={240}
        unoptimized
        className="h-60 w-full object-contain"
      />
      <h3 className="font-bold">{produto.title}</h3>
      <p className="m-0 text-sm">Categoria: {produto.category}</p>
      <p className="m-0 font-bold">{formatarPreco(produto.price)}</p>
      <p className="m-0 text-sm">{produto.description}</p>
      <p className="m-0 text-sm">
        Avaliação: {produto.rating.rate}/5 ({produto.rating.count} avaliações)
      </p>
    </article>
  );
}
