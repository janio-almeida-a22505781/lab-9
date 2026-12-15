import Image from 'next/image';
import Link from 'next/link';
import ContadorPersonalizado from '@/components/ContadorPersonalizado/ContadorPersonalizado';
import type { Tecnologia } from '@/models/interfaces';

interface TecnologiaCardProps {
  tecnologia: Tecnologia;
}

// Cartão de uma tecnologia (lista em /tecnologias).
export default function TecnologiaCard({ tecnologia }: TecnologiaCardProps) {
  // G. Renderização
  return (
    <article className="flex flex-col items-center gap-2 rounded-xl bg-white p-4 shadow">
      {/* Para as imagens: src, alt, width e height são obrigatórios no next/image. */}
      <Image src={tecnologia.image} alt={tecnologia.title} width={96} height={96} />
      <h3 className="font-bold">{tecnologia.title}</h3>
      <p className="m-0 text-center text-sm">{tecnologia.description}</p>
      <p className="m-0 text-sm">Avaliação: {tecnologia.rating}/5</p>
      <div className="flex items-center gap-3">
        <ContadorPersonalizado title={tecnologia.title} />
        <Link href={`/tecnologias/${tecnologia.id}`} className="underline">
          +info
        </Link>
      </div>
    </article>
  );
}
