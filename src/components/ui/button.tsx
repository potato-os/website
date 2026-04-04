type ButtonVariant = "primary" | "secondary";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-black font-semibold hover:bg-accent-hover",
  secondary:
    "border border-glass-border bg-white/5 text-foreground/90 font-semibold hover:bg-white/10",
};

export function Button({
  href,
  variant = "primary",
  children,
  className = "",
}: {
  href: string;
  variant?: ButtonVariant;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm transition ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
