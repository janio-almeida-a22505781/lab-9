import InputTexto from '@/components/InputTexto/InputTexto';
import ListaTarefas from '@/components/ListaTarefas/ListaTarefas';
import SelectTecnologia from '@/components/SelectTecnologia/SelectTecnologia';

// Rota /input (Lab 10): campo de texto, seletor e lista de tarefas.
export default function InputPage() {
  return (
    <section aria-labelledby="titulo-input" className="flex flex-col gap-6">
      <h2 id="titulo-input">Input</h2>
      <InputTexto />
      <SelectTecnologia />
      <ListaTarefas />
    </section>
  );
}
