import FormCompra from '@/components/Carrinho/FormCompra';
import ProdutoCard from '@/components/ProdutoCard/ProdutoCard';
import { formatarPreco } from '@/lib/deisishop';
import type { Product } from '@/models/interfaces';

interface CarrinhoProps {
  cart: Product[];
  total: number;
  aoRemover: (indice: number) => void;
}

// Lab 11 (Carrinho): produtos selecionados, preço total e formulário de compra.
export default function Carrinho({ cart, total, aoRemover }: CarrinhoProps) {
  // G. Renderização
  return (
    <section aria-labelledby="titulo-cesto" className="flex flex-col gap-4">
      <h2 id="titulo-cesto">Cesto</h2>
      {cart.length === 0 ? (
        <p className="m-0">O cesto está vazio.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* O mesmo cartão dos produtos, agora com o botão de remover. */}
          {cart.map((produto, indice) => (
            <ProdutoCard
              key={`${produto.id}-${indice}`}
              produto={produto}
              acao={{ rotulo: '- Remover do cesto', aoClicar: () => aoRemover(indice) }}
            />
          ))}
        </div>
      )}
      <p className="m-0">
        Preço total: <strong>{formatarPreco(total)}</strong>
      </p>
      <FormCompra produtos={cart} />
    </section>
  );
}
