import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { formatarPreco, urlImagem } from '@/lib/deisishop';
import type { Product } from '@/models/interfaces';

interface ProdutoCardProps {
  produto: Product;
  // Botão de ação (por exemplo, adicionar ou remover do cesto). Sem `acao`, o botão não aparece.
  acao?: { rotulo: string; aoClicar: () => void };
  // Se existir, a imagem e o título abrem o detalhe do produto (modal).
  aoAbrirDetalhe?: (produto: Product) => void;
}

// Lab 11: cartão de um produto da DEISI Shop. A descrição e a avaliação só aparecem no detalhe.
export default function ProdutoCard({ produto, acao, aoAbrirDetalhe }: ProdutoCardProps) {
  // G. Renderização
  const conteudo = (
    <>
      {/* `unoptimized`: o Node não valida o certificado da API (cadeia incompleta), por isso
          o otimizador de imagens do Next falharia. Assim, o browser carrega a imagem diretamente. */}
      <Image
        src={urlImagem(produto.image)}
        alt={produto.title}
        width={160}
        height={160}
        unoptimized
        className="h-40 w-full object-contain"
      />
      <h3 className="mt-2 font-bold">{produto.title}</h3>
    </>
  );

  return (
    <article className="flex flex-col gap-2 rounded-xl bg-white p-4 shadow">
      {aoAbrirDetalhe ? (
        <button
          type="button"
          onClick={() => aoAbrirDetalhe(produto)}
          aria-label={`Ver o detalhe de ${produto.title}`}
          className="text-left"
        >
          {conteudo}
        </button>
      ) : (
        <div>{conteudo}</div>
      )}
      <p className="m-0 text-sm">Categoria: {produto.category}</p>
      <p className="m-0 flex-1 font-bold">{formatarPreco(produto.price)}</p>
      <div className="flex items-center gap-3">
        {acao && (
          <Button type="button" onClick={acao.aoClicar}>
            {acao.rotulo}
          </Button>
        )}
        <Link href={`/produtos/${produto.id}`} className="underline">
          +info
        </Link>
      </div>
    </article>
  );
}
