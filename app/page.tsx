import Like from '@/components/Like/Like';
import MagiaDoJSX from '@/components/MagiaDoJSX/MagiaDoJSX';

export default function Home() {
  return (
    <>
      <h2>Bem-vindo!</h2>
      <p>
        Esta aplicação reúne os laboratórios 9, 10 e 11 de Desenvolvimento de Interfaces Web, feitos
        com React e Next.js.
      </p>
      <MagiaDoJSX />
      <Like chave="inicio" />
    </>
  );
}
