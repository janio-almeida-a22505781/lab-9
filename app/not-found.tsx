import Link from 'next/link';

// Página mostrada quando a rota não existe (por exemplo, /tecnologias/999).
export default function NotFound() {
  return (
    <section aria-labelledby="titulo-nao-encontrada" className="flex flex-col items-center gap-3">
      <h2 id="titulo-nao-encontrada">Página não encontrada</h2>
      <p>O endereço que procura não existe.</p>
      <Link href="/" className="underline">
        ← Voltar ao início
      </Link>
    </section>
  );
}
