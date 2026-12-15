'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import type { Tarefa } from '@/models/interfaces';

// Lab 10 (Input): lista de tarefas com inserir, editar e apagar (guardada no localStorage).
export default function ListaTarefas() {
  // A. Gestão de Estados
  const [tarefas, setTarefas] = useLocalStorage<Tarefa[]>('tarefas', []);
  const [novaTarefa, setNovaTarefa] = useState('');
  // Id da tarefa que está a ser editada (ou null) e o texto em edição.
  const [idEmEdicao, setIdEmEdicao] = useState<string | null>(null);
  const [textoEmEdicao, setTextoEmEdicao] = useState('');

  // E. Handlers
  function inserir(evento: React.SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();

    const texto = novaTarefa.trim();

    if (!texto) {
      return;
    }

    setTarefas((anteriores) => [...anteriores, { id: crypto.randomUUID(), texto }]);
    setNovaTarefa('');
  }

  function apagar(id: string) {
    setTarefas((anteriores) => anteriores.filter((tarefa) => tarefa.id !== id));
  }

  function comecarEdicao(tarefa: Tarefa) {
    setIdEmEdicao(tarefa.id);
    setTextoEmEdicao(tarefa.texto);
  }

  function guardarEdicao(evento: React.SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();

    const texto = textoEmEdicao.trim();

    if (!texto) {
      return;
    }

    setTarefas((anteriores) =>
      anteriores.map((tarefa) => (tarefa.id === idEmEdicao ? { ...tarefa, texto } : tarefa)),
    );
    setIdEmEdicao(null);
  }

  // G. Renderização
  return (
    <section aria-labelledby="titulo-tarefas" className="flex flex-col gap-2">
      <h3 id="titulo-tarefas">Lista de tarefas</h3>
      <form onSubmit={inserir} className="flex gap-2">
        <label htmlFor="nova-tarefa" className="sr-only">
          Nova tarefa
        </label>
        <input
          id="nova-tarefa"
          type="text"
          value={novaTarefa}
          onChange={(evento) => setNovaTarefa(evento.target.value)}
          placeholder="Nova tarefa"
          className="flex-1 rounded-md border bg-white px-3 py-2"
        />
        <Button type="submit">Inserir</Button>
      </form>
      {tarefas.length === 0 ? (
        <p className="m-0">Não há tarefas.</p>
      ) : (
        <ul className="m-0 list-none">
          {tarefas.map((tarefa) => (
            <li key={tarefa.id} className="flex items-center gap-2">
              {idEmEdicao === tarefa.id ? (
                <form onSubmit={guardarEdicao} className="flex flex-1 gap-2">
                  <label htmlFor="editar-tarefa" className="sr-only">
                    Editar tarefa
                  </label>
                  <input
                    id="editar-tarefa"
                    type="text"
                    value={textoEmEdicao}
                    onChange={(evento) => setTextoEmEdicao(evento.target.value)}
                    className="flex-1 rounded-md border bg-white px-3 py-1"
                  />
                  <Button type="submit" size="sm">
                    Guardar
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setIdEmEdicao(null)}
                  >
                    Cancelar
                  </Button>
                </form>
              ) : (
                <>
                  <span className="flex-1">{tarefa.texto}</span>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => comecarEdicao(tarefa)}
                  >
                    Editar
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => apagar(tarefa.id)}
                  >
                    Apagar
                  </Button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
