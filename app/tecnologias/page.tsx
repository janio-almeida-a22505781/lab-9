import TecnologiaCard from '@/components/TecnologiaCard/TecnologiaCard';
import tecnologias from '@/app/data/tecnologias.json';
import type { Tecnologia } from '@/models/interfaces';

export default function TecnologiasPage() {
  // B. Dados
  // O import de um ficheiro JSON já devolve objetos JavaScript (não é preciso JSON.parse).
  const lista: Tecnologia[] = tecnologias;

  // G. Renderização
  return (
    <section aria-labelledby="titulo-tecnologias">
      <h2 id="titulo-tecnologias">Tecnologias Exploradas</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {lista.map((tecnologia) => (
          <TecnologiaCard key={tecnologia.id} tecnologia={tecnologia} />
        ))}
      </div>
    </section>
  );
}
