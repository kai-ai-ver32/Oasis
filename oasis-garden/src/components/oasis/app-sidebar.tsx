"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogIn, LogOut, Sprout, UserRound } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { OasisLogo } from "@/components/oasis/oasis-logo";
import { canAccess, homeFor, useAccess } from "@/lib/access";
import { useLang } from "@/lib/i18n";
import { common, findNavItem, navItems } from "@/lib/nav";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function AppSidebar() {
  const pathname = usePathname();
  const active = findNavItem(pathname);
  const { t } = useLang();
  const { setOpenMobile } = useSidebar();
  const router = useRouter();
  const { mode, signOut } = useAccess();
  // Nothing until the access mode is known, so guests never see every tab flash by.
  const items = mode === null ? [] : navItems.filter((item) => canAccess(mode, item.href));

  return (
    <Sidebar collapsible="offcanvas" className="border-r-0">
      <SidebarHeader className="px-4 pt-5 pb-3">
        <Link href={homeFor(mode)} onClick={() => setOpenMobile(false)}>
          <OasisLogo variant="wordmark" />
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1.5 px-1">
              {items.map((item) => {
                const isActive = active?.href === item.href;
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      size="lg"
                      className="h-11 rounded-xl px-3 text-[0.95rem] text-primary data-[active=true]:bg-accent data-[active=true]:font-bold data-[active=true]:text-primary"
                    >
                      <Link href={item.href} onClick={() => setOpenMobile(false)}>
                        <item.icon className="size-[1.1rem]" aria-hidden />
                        <span>{t(item.label)}</span>
                      </Link>
                    </SidebarMenuButton>
                    {item.badge ? (
                      <SidebarMenuBadge className="top-3 rounded-md bg-amber-100 text-amber-800">
                        {item.badge}
                      </SidebarMenuBadge>
                    ) : null}
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-3">
        {mode === "member" ? (
          <div className="flex items-center gap-3 rounded-xl bg-accent/60 p-3">
            <span className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground">
              <UserRound className="size-4" aria-hidden />
            </span>
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-sm font-bold">{t(common.volunteer)}</p>
              <p className="truncate text-xs text-muted-foreground">{t(common.sharedAccount)}</p>
            </div>
            <button
              type="button"
              onClick={async () => {
                // end the real Supabase session too, not just the browser's access flag
                await createSupabaseBrowserClient().auth.signOut().catch(() => {});
                signOut();
                router.push("/");
                router.refresh();
              }}
              className="rounded-lg p-2 text-primary hover:bg-accent"
              aria-label={t(common.signOut)}
              title={t(common.signOut)}
            >
              <LogOut className="size-4" aria-hidden />
            </button>
          </div>
        ) : mode === "guest" ? (
          <div className="flex flex-col gap-3 rounded-xl bg-accent/60 p-3">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-full bg-white text-primary ring-1 ring-primary/15">
                <Sprout className="size-4" aria-hidden />
              </span>
              <div className="min-w-0 flex-1 leading-tight">
                <p className="truncate text-sm font-bold">{t(common.guest)}</p>
                <p className="truncate text-xs text-muted-foreground">{t(common.exploring)}</p>
              </div>
            </div>
            <Link
              href="/login"
              onClick={() => setOpenMobile(false)}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-primary text-sm font-bold text-primary-foreground hover:bg-primary/90"
            >
              <LogIn className="size-4" aria-hidden /> {t(common.logIn)}
            </Link>
          </div>
        ) : null}
      </SidebarFooter>
    </Sidebar>
  );
}
