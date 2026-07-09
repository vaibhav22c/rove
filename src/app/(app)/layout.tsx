import { Sidebar } from "@/components/layout/sidebar";
import { Providers } from "@/components/layout/providers";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <Providers>
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 pl-60">
          {children}
        </main>
      </div>
    </Providers>
  );
}
