'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useLocalStorage } from '@/hooks/useLocalStorage';

interface LikeProps {
  // Identifica este botão: cada `chave` tem o seu próprio contador no localStorage.
  chave: string;
}

// Lab 9 (Likes): botão que conta likes, guarda-os no localStorage e regista-os na consola.
export default function Like({ chave }: LikeProps) {
  // A. Gestão de Estados
  const [likes, setLikes] = useLocalStorage<number>(`likes-${chave}`, 0);

  // E. Handlers
  function handleClick() {
    setLikes((anterior) => anterior + 1);
  }

  // F. Efeitos
  // RECEITA: useEffect com dependências: corre sempre que `likes` muda.
  useEffect(() => {
    console.log(`Likes (${chave}):`, likes);
  }, [chave, likes]);

  // G. Renderização
  return (
    <Button type="button" variant="outline" onClick={handleClick}>
      👍 Gosto ({likes})
    </Button>
  );
}
