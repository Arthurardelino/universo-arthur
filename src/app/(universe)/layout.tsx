import { Sidebar } from "@/components/layout/Sidebar";

export default function UniverseLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh bg-background">
      <Sidebar />
      <main className="flex-1 min-w-0">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-8 md:py-12 pt-16 md:pt-12">
          {children}
        </div>
      </main>
    </div>
  );
}
