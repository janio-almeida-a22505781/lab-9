'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

// A. Dados
const ligacoes = [
  { href: '/', texto: 'Início' },
  { href: '/sobre', texto: 'Sobre' },
  { href: '/caracteristicas', texto: 'Características' },
  { href: '/tecnologias', texto: 'Tecnologias' },
  { href: '/contador', texto: 'Contador' },
  { href: '/input', texto: 'Input' },
  { href: '/produtos', texto: 'Produtos' },
  { href: '/categorias', texto: 'Categorias' },
];

export default function Header() {
  // A. Gestão de Estados
  const pathname = usePathname();

  // D. Funções utilitárias
  // A ligação "Início" só fica ativa em "/"; as outras também nas sub-rotas (ex.: /produtos/3).
  function estaAtiva(href: string) {
    return href === '/' ? pathname === '/' : pathname.startsWith(href);
  }

  // G. Renderização
  return (
    <header className="flex w-full max-w-5xl flex-col items-center gap-3">
      <h1>React & Next.js</h1>
      <nav aria-label="Navegação principal">
        <ul className="m-0 flex list-none flex-wrap justify-center gap-x-4 gap-y-1">
          {ligacoes.map((ligacao) => (
            <li key={ligacao.href} className="mt-0">
              <Link
                href={ligacao.href}
                aria-current={estaAtiva(ligacao.href) ? 'page' : undefined}
                className={estaAtiva(ligacao.href) ? 'font-bold underline' : 'hover:underline'}
              >
                {ligacao.texto}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
