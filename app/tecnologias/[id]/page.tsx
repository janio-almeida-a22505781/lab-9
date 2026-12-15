import { notFound } from 'next/navigation';
import TecnologiaDetailsCard from '@/components/TecnologiaDetailsCard/TecnologiaDetailsCard';
import tecnologias from '@/app/data/tecnologias.json';
import type { Tecnologia } from '@/models/interfaces';

// Gera as páginas de todas as tecnologias no build (rota dinâmica /tecnologias/[id]).
export function generateStaticParams() {
  return tecnologias.map((tecnologia) => ({ id: String(tecnologia.id) }));
}

export default async function TecnologiaPage({ params }: { params: Promise<{ id: string }> }) {
  // B. Dados
  const { id } = await params;
  const lista: Tecnologia[] = tecnologias;
  const tecnologia = lista.find((item) => String(item.id) === id);

  if (!tecnologia) {
    notFound();
  }

  // G. Renderização
  return <TecnologiaDetailsCard tecnologia={tecnologia} />;
}
