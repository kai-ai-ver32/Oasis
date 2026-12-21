import {
  BookOpen,
  HandHeart,
  Hand,
  LayoutGrid,
  ListChecks,
  NotebookPen,
  Radio,
  Sprout,
  type LucideIcon,
} from "lucide-react";
import type { Localized } from "@/lib/i18n";

export type NavItem = {
  href: string;
  label: Localized;
  icon: LucideIcon;
  badge?: number;
};

/** Sidebar order follows the Figma layout. */
export const navItems: NavItem[] = [
  { href: "/dashboard", label: { en: "Dashboard", es: "Inicio" }, icon: LayoutGrid },
  { href: "/garden", label: { en: "Our Garden", es: "Nuestro Jardín" }, icon: Sprout },
  { href: "/tasks", label: { en: "Tasks", es: "Tareas" }, icon: ListChecks },
  { href: "/observations", label: { en: "Observations", es: "Observaciones" }, icon: NotebookPen },
  { href: "/sensors", label: { en: "Sensors", es: "Sensores" }, icon: Radio },
  { href: "/volunteering", label: { en: "Volunteering", es: "Voluntariado" }, icon: Hand },
  { href: "/learning", label: { en: "Learning", es: "Aprendizaje" }, icon: BookOpen },
  { href: "/contributions", label: { en: "Contributions", es: "Contribuciones" }, icon: HandHeart },
];

export function findNavItem(pathname: string) {
  return navItems.find(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
  );
}

/** Small shared UI strings used across pages. */
export const common = {
  saved: { en: "Saved", es: "Guardado" },
  saving: { en: "Saving…", es: "Guardando…" },
  deleted: { en: "Deleted", es: "Eliminado" },
  delete: { en: "Delete", es: "Eliminar" },
  deleteConfirm: {
    en: "Delete this for everyone? This can't be undone.",
    es: "¿Eliminar esto para todos? No se puede deshacer.",
  },
  cancel: { en: "Cancel", es: "Cancelar" },
  save: { en: "Save", es: "Guardar" },
  justNow: { en: "Just now", es: "Ahora mismo" },
  openPhoto: { en: "Open photo", es: "Abrir foto" },
  bed: { en: "Bed", es: "Cama" },
  allBeds: { en: "General", es: "General" },
  signOut: { en: "Sign out", es: "Cerrar sesión" },
  volunteer: { en: "Volunteer", es: "Voluntario" },
  sharedAccount: { en: "Shared account", es: "Cuenta compartida" },
  learnMore: { en: "learn more at", es: "más información en" },
  guest: { en: "Guest", es: "Invitado" },
  exploring: { en: "Exploring the garden", es: "Explorando el jardín" },
  logIn: { en: "Log in", es: "Entrar" },
} satisfies Record<string, Localized>;
