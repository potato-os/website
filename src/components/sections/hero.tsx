import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HERO_BADGES } from "@/lib/content";

export function Hero() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        {/* Left column */}
        <div>
          <div className="flex flex-wrap items-center gap-2 animate-fade-up">
            {HERO_BADGES.map((b) => (
              <Badge key={b}>{b}</Badge>
            ))}
          </div>

          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-text-white animate-fade-up animation-delay-100 sm:text-5xl">
            Your own local AI box.
            <span className="text-accent"> Flash &rarr; boot &rarr; chat.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-muted animate-fade-up animation-delay-200">
            Potato OS is a simple operating system image for Raspberry Pi that
            lets you host models locally, expose an OpenAI-compatible endpoint,
            and tinker via SSH &mdash; with a tiny web portal for setup and chat.
          </p>

          <div className="mt-7 flex flex-col gap-3 animate-fade-up animation-delay-300 sm:flex-row">
            <Button href="#get-started">Download &amp; flash</Button>
            <Button href="#product" variant="secondary">
              What&apos;s inside
            </Button>
          </div>

          <div className="mt-8 grid gap-3 animate-fade-up animation-delay-400 sm:grid-cols-2">
            <div className="rounded-2xl border border-glass-border bg-glass p-4">
              <div className="text-sm font-semibold text-text-white">
                Zero drama setup
              </div>
              <div className="mt-1 text-sm text-muted">
                Headless Wi&#8209;Fi, model download, web portal.
              </div>
            </div>
            <div className="rounded-2xl border border-glass-border bg-glass p-4">
              <div className="text-sm font-semibold text-text-white">
                Made for tinkering
              </div>
              <div className="mt-1 text-sm text-muted">
                SSH enabled, agent-friendly conventions.
              </div>
            </div>
          </div>
        </div>

        {/* Right column — dashboard mockup */}
        <div className="relative animate-fade-up animation-delay-500">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-amber-500/20 via-red-500/10 to-emerald-500/10 blur-2xl" />
          <div className="relative rounded-[2rem] border border-glass-border bg-glass p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] noise">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-card-status-bg text-lg">
                  🍓
                </div>
                <div>
                  <div className="text-sm font-semibold text-text-white">
                    Runs on Raspberry Pi 5
                  </div>
                  <div className="text-xs text-muted">
                    Trusted LAN-first &bull; MVP speed
                  </div>
                </div>
              </div>
              <Badge>Local</Badge>
            </div>

            <div className="mt-6 grid gap-4">
              <StatusCard
                label="Portal"
                status="Online"
                statusColor="text-emerald-400"
                description="Status + chat UI in your browser"
              />
              <StatusCard
                label="Model"
                status="Downloading\u2026"
                statusColor="text-amber-500"
                description="Auto-pulls a default model once online"
              />
              <StatusCard
                label="API"
                status="Ready"
                statusColor="text-sky-500"
                description="OpenAI-compatible endpoint for tools & apps"
              />
            </div>

            <div className="mt-6">
              <div className="text-xs font-semibold text-foreground/70">
                Quick ping
              </div>
              <div className="mt-2 rounded-2xl border border-glass-border bg-code-bg p-3 font-mono text-xs text-foreground/80">
                <span className="text-muted/60">$</span> potatoctl doctor
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusCard({
  label,
  status,
  statusColor,
  description,
}: {
  label: string;
  status: string;
  statusColor: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-glass-border bg-card-status-bg p-4">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold text-text-white">{label}</div>
        <span className={`text-xs status-pulse ${statusColor}`}>{status}</span>
      </div>
      <div className="mt-2 text-xs text-muted">{description}</div>
    </div>
  );
}
