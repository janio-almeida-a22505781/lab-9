import Contador from '@/components/Contador/Contador';

// Rota /contador (Lab 10).
export default function ContadorPage() {
  return (
    <section aria-labelledby="titulo-contador">
      <h2 id="titulo-contador" className="mb-4 text-center">
        Contador
      </h2>
      <Contador />
    </section>
  );
}
