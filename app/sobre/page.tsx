import Like from '@/components/Like/Like';

// Rota /sobre: o nome da pasta é o nome da rota.
export default function SobrePage() {
  return (
    <section aria-labelledby="titulo-sobre">
      <h2 id="titulo-sobre">Sobre</h2>
      <p>
        Projeto de Jânio Kevin Luduvice Almeida (a22505781) para a unidade curricular
        Desenvolvimento de Interfaces Web, Licenciatura em Engenharia Informática, ULusófona.
      </p>
      <p>
        A aplicação foi feita com React e Next.js (App Router), TypeScript e Tailwind CSS, e consome
        a API da DEISI Shop.
      </p>
      <Like chave="sobre" />
    </section>
  );
}
