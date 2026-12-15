// Lab 9: componente que mostra o JSX a inserir variáveis (JSX e texto) e expressões.
export default function MagiaDoJSX() {
  // D. Funções utilitárias / variáveis
  // Uma variável pode guardar JSX...
  const destaque = <strong className="text-blue-900">O JSX junta HTML e JavaScript</strong>;
  // ...e outra pode guardar texto.
  const frase = 'As chavetas {} inserem no JSX qualquer expressão JavaScript.';

  // G. Renderização
  return (
    <section aria-labelledby="titulo-magia">
      <h2 id="titulo-magia">A magia do JSX</h2>
      <p>{destaque}</p>
      <p>{frase}</p>
      <p>2 + 3 = {2 + 3}</p>
    </section>
  );
}
