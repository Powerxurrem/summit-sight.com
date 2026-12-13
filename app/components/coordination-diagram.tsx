import { VestarynEnvironment } from "./vestaryn-environment";

export function CoordinationDiagram({ compact = false }: { compact?: boolean }) {
  return <VestarynEnvironment compact={compact}/>;
}
