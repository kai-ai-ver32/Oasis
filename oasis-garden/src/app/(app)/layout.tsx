import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/oasis/app-sidebar";
import { AppHeader } from "@/components/oasis/app-header";
import { AccessGate } from "@/components/oasis/access-gate";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="min-h-svh bg-background">
        <AppHeader />
        <main className="flex-1">
          <AccessGate>{children}</AccessGate>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
