import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // O create-next-app liga `cacheComponents` e `partialPrefetching` por omissão nesta versão.
  // Ficam desligados para seguir o GitBook: `new Date()` no layout (ano no rodapé),
  // rotas dinâmicas e `useParams` funcionam sem `Suspense` nem `use cache`.

  // Os produtos e as imagens da DEISI Shop vêm de outro domínio (ver `lib/deisishop.ts`).
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'deisishop.pw.deisi.ulusofona.pt' }],
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
