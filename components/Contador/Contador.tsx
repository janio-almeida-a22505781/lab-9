'use client';

import { Button } from '@/components/ui/button';
import { useLocalStorage } from '@/hooks/useLocalStorage';

// A. Constantes
const minimo = 0;
const maximo = 10;

interface EstadoContador {
  valor: number;
  // Todos os valores por onde o contador já passou.
  historico: number[];
}

// Lab 10: contador de 0 a 10 com cores, histórico e persistência no localStorage.
export default function Contador() {
  // A. Gestão de Estados
  const [contador, setContador] = useLocalStorage<EstadoContador>('contador', {
    valor: minimo,
    historico: [minimo],
  });

  // D. Funções utilitárias
  // Vermelho de 0 a 3, amarelo de 4 a 7 e verde de 8 a 10.
  function classeCor(valor: number) {
    if (valor <= 3) {
      return 'bg-red-200 text-red-800';
    }

    return valor <= 7 ? 'bg-yellow-200 text-yellow-800' : 'bg-green-200 text-green-800';
  }

  // E. Handlers
  function alterar(diferenca: number) {
    setContador((anterior) => {
      const valor = Math.min(maximo, Math.max(minimo, anterior.valor + diferenca));

      if (valor === anterior.valor) {
        return anterior;
      }

      return { valor, historico: [...anterior.historico, valor] };
    });
  }

  function repor() {
    setContador((anterior) =>
      anterior.valor === minimo
        ? anterior
        : { valor: minimo, historico: [...anterior.historico, minimo] },
    );
  }

  function limparHistorico() {
    setContador((anterior) => ({ valor: anterior.valor, historico: [anterior.valor] }));
  }

  // G. Renderização
  return (
    <div className="flex flex-col items-center gap-4">
      <p
        className={`m-0 rounded-xl px-8 py-4 text-5xl font-bold ${classeCor(contador.valor)}`}
        aria-live="polite"
      >
        {contador.valor}
      </p>
      <div className="flex gap-2">
        <Button type="button" onClick={() => alterar(-1)} disabled={contador.valor === minimo}>
          − Diminuir
        </Button>
        <Button type="button" onClick={() => alterar(1)} disabled={contador.valor === maximo}>
          + Aumentar
        </Button>
        <Button type="button" variant="outline" onClick={repor}>
          Repor
        </Button>
      </div>
      <section aria-labelledby="titulo-historico" className="w-full max-w-sm">
        <h3 id="titulo-historico">Histórico</h3>
        <ul>
          {/* O histórico só cresce no fim, por isso o índice serve de `key`. */}
          {contador.historico.map((valor, indice) => (
            <li key={indice}>{valor}</li>
          ))}
        </ul>
        <Button type="button" variant="outline" className="mt-3" onClick={limparHistorico}>
          Limpar histórico
        </Button>
      </section>
    </div>
  );
}
