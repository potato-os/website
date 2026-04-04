import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen">
      {/* Background blobs */}
      <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-amber-500/20 blur-3xl blob-animate" />
        <div className="absolute top-48 right-[-10rem] h-72 w-[36rem] rounded-full bg-red-500/15 blur-3xl blob-animate-delayed" />
        <div className="absolute bottom-[-14rem] left-[-10rem] h-72 w-[44rem] rounded-full bg-emerald-500/10 blur-3xl blob-animate-slow" />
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
