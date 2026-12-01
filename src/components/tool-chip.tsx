import { accessLabel, toolByName, type ToolAccess } from '@/lib/tools';

/** Mono pill for one MCP tool, with a coloured dot for its access type. */
export function ToolChip({ name, showAccess = false }: { name: string; showAccess?: boolean }) {
  const tool = toolByName.get(name);
  if (!tool) throw new Error(`Unknown MCP tool "${name}" (not in src/lib/tools.ts)`);
  return (
    <span className="ot-chip" title={tool.why}>
      <AccessDot access={tool.access} />
      <code>{name}</code>
      {showAccess ? <span className="ot-chip-access">{accessLabel[tool.access]}</span> : null}
    </span>
  );
}

export function AccessDot({ access }: { access: ToolAccess }) {
  return <span className="ot-dot" data-access={access} aria-hidden />;
}
