export function Card({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="relative rounded-2xl border border-glass-border bg-glass p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] transition hover:border-glass-border-hover noise">
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-glass-border text-text-white">
          {icon}
        </div>
        <h3 className="text-base font-semibold text-text-white">{title}</h3>
      </div>
      <div className="mt-3 text-sm leading-6 text-muted">{children}</div>
    </div>
  );
}
