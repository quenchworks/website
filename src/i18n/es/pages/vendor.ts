// Copy for the per-vendor alternative pages.
import type { Copy } from '../../en/pages/vendor';

const copy: Copy = {
  metaTitle: ({ name }: { name: string }) => `QuenchWorks frente a ${name} · Una alternativa gratuita y firmada`,
  metaDescription: ({ name }: { name: string }) => `Cómo se compara QuenchWorks con ${name} en precio, endurecimiento, firma, SBOM, procedencia SLSA y charts de Helm: característica a característica, conservador y verificable.`,
};

export default copy;
