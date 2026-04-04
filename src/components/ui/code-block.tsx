export function CodeBlock({ children }: { children: React.ReactNode }) {
  return (
    <pre className="overflow-x-auto rounded-2xl border border-glass-border bg-black/40 p-4 font-mono text-xs leading-5 text-foreground/80 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] sm:text-sm">
      <code>{children}</code>
    </pre>
  );
}
