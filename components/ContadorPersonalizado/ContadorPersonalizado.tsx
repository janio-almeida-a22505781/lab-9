'use client';

import { Button } from '@/components/ui/button';
import { useLocalStorage } from '@/hooks/useLocalStorage';

interface ContadorPersonalizadoProps {
  // Cada título tem o seu próprio contador de likes no localStorage.
  title: string;
}

// Lab 10: botão que mostra os likes dados a esta tecnologia, guardados por título.
export default function ContadorPersonalizado({ title }: ContadorPersonalizadoProps) {
  // A. Gestão de Estados
  const [likes, setLikes] = useLocalStorage<number>(`likes-tecnologia-${title}`, 0);

  // G. Renderização
  return (
    <Button
      type="button"
      variant="outline"
      aria-label={`Gostar de ${title} (${likes} likes)`}
      onClick={() => setLikes((anterior) => anterior + 1)}
    >
      👍 {likes}
    </Button>
  );
}
