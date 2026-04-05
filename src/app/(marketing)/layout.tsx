import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen">
      {/* Background blobs — colors driven by CSS vars */}
      <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full blur-3xl blob-animate" style={{ background: "var(--blob-amber)" }} />
        <div className="absolute top-48 right-[-10rem] h-72 w-[36rem] rounded-full blur-3xl blob-animate-delayed" style={{ background: "var(--blob-red)" }} />
        <div className="absolute bottom-[-14rem] left-[-10rem] h-72 w-[44rem] rounded-full blur-3xl blob-animate-slow" style={{ background: "var(--blob-emerald)" }} />
      </div>

      {/* Dot grid overlay */}
      <div aria-hidden className="pointer-events-none fixed inset-0 dot-grid" />

      <div className="relative">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </div>
    </div>
  );
}
