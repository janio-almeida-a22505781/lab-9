'use client';

import { useEffect, useState } from 'react';
import useSWR from 'swr';
import Carrinho from '@/components/Carrinho/Carrinho';
import ProdutoCard from '@/components/ProdutoCard/ProdutoCard';
import ProdutoDetalhe from '@/components/ProdutoDetalhe/ProdutoDetalhe';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { fetcher, urlApi } from '@/lib/deisishop';
import type { Product } from '@/models/interfaces';

export default function ProdutosPage() {
  // A. Gestão de Estados
  const [search, setSearch] = useState('');
  const [ordenacao, setOrdenacao] = useState('');
  const [filteredData, setFilteredData] = useState<Product[]>([]);
  const [produtoAberto, setProdutoAberto] = useState<Product | null>(null);
  const [cart, setCart] = useLocalStorage<Product[]>('lab11-cart', []);

  // B. Fetch de Dados
  // RECEITA: useSWR (data, error, isLoading) para ler dados de uma API no browser.
  const { data, error, isLoading } = useSWR<Product[]>(`${urlApi}/products`, fetcher);

  // C. Transformação/processamento de Dados
  const total = cart.reduce((soma, produto) => soma + Number(produto.price), 0);

  // E. Handlers
  function adicionarAoCarrinho(produto: Product) {
    setCart((anterior) => [...anterior, produto]);
  }

  function removerDoCarrinho(indice: number) {
    setCart((anterior) => anterior.filter((_, posicao) => posicao !== indice));
  }

  // F. Efeitos
  // Pesquisa e ordenação (Lab 11): sempre que os dados, a pesquisa ou a ordenação mudam,
  // `filteredData` é recalculado. A pesquisa ignora maiúsculas e minúsculas.
  useEffect(() => {
    if (!data) {
      return;
    }

    const texto = search.trim().toLowerCase();
    const resultado = data.filter((produto) => produto.title.toLowerCase().includes(texto));

    if (ordenacao === 'nome-asc') {
      resultado.sort((a, b) => a.title.localeCompare(b.title, 'pt'));
    } else if (ordenacao === 'nome-desc') {
      resultado.sort((a, b) => b.title.localeCompare(a.title, 'pt'));
    } else if (ordenacao === 'preco-asc') {
      resultado.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (ordenacao === 'preco-desc') {
      resultado.sort((a, b) => Number(b.price) - Number(a.price));
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect -- padrão pedido no Lab 11 (Pesquisa): useEffect atualiza o estado filteredData
    setFilteredData(resultado);
  }, [data, search, ordenacao]);

  // G. Renderização
  return (
    <div className="flex flex-col gap-8">
      <section aria-labelledby="titulo-produtos">
        <h2 id="titulo-produtos">Produtos</h2>
        <div className="my-4 flex flex-wrap items-center gap-3">
          <label htmlFor="pesquisa">Pesquisar</label>
          <input
            id="pesquisa"
            type="search"
            value={search}
            onChange={(evento) => setSearch(evento.target.value)}
            placeholder="Nome do produto"
            className="rounded-md border bg-white px-3 py-2"
          />
          <label htmlFor="ordenacao">Ordenar</label>
          <select
            id="ordenacao"
            value={ordenacao}
            onChange={(evento) => setOrdenacao(evento.target.value)}
            className="rounded-md border bg-white px-3 py-2"
          >
            <option value="">Sem ordenação</option>
            <option value="nome-asc">Nome (A-Z)</option>
            <option value="nome-desc">Nome (Z-A)</option>
            <option value="preco-asc">Preço crescente</option>
            <option value="preco-desc">Preço decrescente</option>
          </select>
        </div>
        {isLoading && <p role="status">A carregar produtos...</p>}
        {error && (
          <p role="alert" className="font-bold text-red-700">
            Não foi possível carregar os produtos. Tente novamente mais tarde.
          </p>
        )}
        {data && filteredData.length === 0 && search !== '' && <p>Nenhum produto encontrado.</p>}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredData.map((produto) => (
            <ProdutoCard
              key={produto.id}
              produto={produto}
              aoAbrirDetalhe={setProdutoAberto}
              acao={{
                rotulo: '+ Adicionar ao cesto',
                aoClicar: () => adicionarAoCarrinho(produto),
              }}
            />
          ))}
        </div>
      </section>

      <Carrinho cart={cart} total={total} aoRemover={removerDoCarrinho} />

      {/* Modal (Lab 11): componente Dialog do shadcn com o detalhe completo do produto. */}
      <Dialog
        open={produtoAberto !== null}
        onOpenChange={(aberto) => {
          if (!aberto) {
            setProdutoAberto(null);
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{produtoAberto?.title}</DialogTitle>
            <DialogDescription>Detalhe do produto</DialogDescription>
          </DialogHeader>
          {produtoAberto && <ProdutoDetalhe produto={produtoAberto} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}
