'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { comprarProdutos, formatarPreco } from '@/lib/deisishop';
import type { BuyResponse, Product } from '@/models/interfaces';

interface FormCompraProps {
  produtos: Product[];
}

// Lab 11 (Comprar): formulário que envia o cesto para POST /buy.
export default function FormCompra({ produtos }: FormCompraProps) {
  // A. Gestão de Estados
  const [nome, setNome] = useState('');
  const [estudante, setEstudante] = useState(false);
  const [cupao, setCupao] = useState('');
  const [aEnviar, setAEnviar] = useState(false);
  const [resultado, setResultado] = useState<BuyResponse | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  // E. Handlers
  async function handleComprar(evento: React.SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    setResultado(null);
    setErro(null);

    if (produtos.length === 0) {
      setErro('O cesto está vazio. Adicione produtos antes de comprar.');
      return;
    }

    setAEnviar(true);

    try {
      const compra = await comprarProdutos({
        products: produtos.map((produto) => produto.id),
        student: estudante,
        coupon: cupao.trim(),
        name: nome.trim(),
      });

      setResultado(compra);
    } catch (error) {
      console.error('Não foi possível concluir a compra.', error);
      setErro(error instanceof Error ? error.message : 'Erro desconhecido.');
    } finally {
      setAEnviar(false);
    }
  }

  // G. Renderização
  return (
    <form onSubmit={handleComprar} className="flex flex-col gap-3">
      <label htmlFor="nome-comprador">Nome</label>
      <input
        id="nome-comprador"
        type="text"
        value={nome}
        onChange={(evento) => setNome(evento.target.value)}
        className="rounded-md border bg-white px-3 py-2"
      />
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={estudante}
          onChange={(evento) => setEstudante(evento.target.checked)}
        />
        Sou estudante da DEISI
      </label>
      <label htmlFor="cupao">Cupão de desconto</label>
      <input
        id="cupao"
        type="text"
        value={cupao}
        onChange={(evento) => setCupao(evento.target.value)}
        className="rounded-md border bg-white px-3 py-2"
      />
      <Button type="submit" disabled={aEnviar}>
        {aEnviar ? 'A comprar...' : 'Comprar'}
      </Button>
      {resultado && (
        <p role="status" className="m-0 font-bold">
          {resultado.message} Total: {formatarPreco(resultado.totalCost)}. Referência de pagamento:{' '}
          {resultado.reference}
        </p>
      )}
      {erro && (
        <p role="alert" className="m-0 font-bold text-red-700">
          Não foi possível concluir a compra: {erro}
        </p>
      )}
    </form>
  );
}
