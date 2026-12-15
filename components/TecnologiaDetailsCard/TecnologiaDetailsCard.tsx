import Image from 'next/image';
import Link from 'next/link';
import ContadorPersonalizado from '@/components/ContadorPersonalizado/ContadorPersonalizado';
import type { Tecnologia } from '@/models/interfaces';

interface TecnologiaDetailsCardProps {
  tecnologia: Tecnologia;
}

// Detalhe de uma tecnologia (página /tecnologias/[id]).
export default function TecnologiaDetailsCard({ tecnologia }: TecnologiaDetailsCardProps) {
  // G. Renderização
  return (
    <article className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-xl bg-white p-6 shadow">
      <Image src={tecnologia.image} alt={tecnologia.title} width={160} height={160} />
      <h2>{tecnologia.title}</h2>
      <p className="m-0 text-center">{tecnologia.description}</p>
      <p className="m-0">Avaliação: {tecnologia.rating}/5</p>
      <ContadorPersonalizado title={tecnologia.title} />
      <Link href="/tecnologias" className="underline">
        ← Voltar às tecnologias
      </Link>
    </article>
  );
}
