"use client";

import { useOptimistic, useState, useTransition } from "react";
import { toast } from "sonner";
import { CheckCircle2, Plus, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { DeleteButton } from "@/components/oasis/delete-button";
import { PageShell, SoftCard } from "@/components/oasis/page-shell";
import { PhotoPicker } from "@/components/oasis/photo-picker";
import { createTask, deleteTask, setTaskDone } from "@/lib/actions/tasks";
import { formatWhen } from "@/lib/format";
import { pick, type BedId, type MemberRole, type TaskItem } from "@/lib/garden-types";
import { useLang } from "@/lib/i18n";
import { common } from "@/lib/nav";
import { submitWithPhotos } from "@/lib/submit";

const copy = {
  title: { en: "Tasks", es: "Tareas" },
  doFirst: { en: "Do first", es: "Primero" },
  auto: { en: "From sensors", es: "De los sensores" },
  autoHint: {
    en: "Created automatically because Bed 1's soil moisture dropped below 30%.",
    es: "Creada automáticamente porque la humedad de la Cama 1 bajó de 30%.",
  },
  general: { en: "General", es: "General" },
  beds: { en: "Beds", es: "Camas" },
  completed: { en: "Recently completed", es: "Completadas recientemente" },
  by: { en: "by", es: "por" },
  add: { en: "Add task", es: "Agregar tarea" },
  addTitle: { en: "Add a task to the bulletin board", es: "Agregar una tarea al tablero" },
  addDesc: {
    en: "Anything that needs doing that you didn't have time for? Post it here so the next volunteer can pick it up.",
    es: "¿Algo que necesita hacerse y no tuviste tiempo? Publícalo aquí para que el próximo voluntario lo haga.",
  },
  taskLabel: { en: "What needs to be done?", es: "¿Qué hay que hacer?" },
  taskPlaceholder: { en: "e.g. Clean up spilled soil near Bed 2", es: "ej. Limpiar la tierra derramada cerca de la Cama 2" },
  bedLabel: { en: "Where?", es: "¿Dónde?" },
  priorityLabel: { en: "Priority", es: "Prioridad" },
  normal: { en: "Normal", es: "Normal" },
  photo: { en: "Photo (optional)", es: "Foto (opcional)" },
  empty: { en: "All done — nice work! 🌱", es: "¡Todo listo, buen trabajo! 🌱" },
  noneDone: { en: "Nothing checked off yet.", es: "Todavía no se ha completado nada." },
  doneToast: { en: "Nice work! Task checked off.", es: "¡Buen trabajo! Tarea completada." },
};

function bedLabel(beds: BedId[], t: ReturnType<typeof useLang>["t"]) {
  if (beds.length === 0) return t(copy.general);
  if (beds.length === 1) return `${t(common.bed)} ${beds[0]}`;
  return `${t(copy.beds)} ${beds.join(" & ")}`;
}

export function TasksView({
  openTasks,
  doneTasks,
  role,
}: {
  openTasks: TaskItem[];
  doneTasks: TaskItem[];
  role: MemberRole;
}) {
  const { t, lang } = useLang();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState({ title: "", bed: "0", priority: "normal" });
  const [photos, setPhotos] = useState<File[]>([]);
  const [saving, setSaving] = useState(false);
  const [, startTransition] = useTransition();

  // Checkboxes move the task right away; the server catches up a moment later.
  const [pendingDone, setPendingDone] = useOptimistic(
    new Map<string, boolean>(),
    (current, [id, done]: [string, boolean]) => new Map(current).set(id, done),
  );
  const isDone = (task: TaskItem) => pendingDone.get(task.id) ?? task.done;
  const all = [...openTasks, ...doneTasks];
  const open_ = all.filter((x) => !isDone(x));
  const done = all.filter(isDone);

  function toggle(id: string, checked: boolean) {
    startTransition(async () => {
      setPendingDone([id, checked]);
      const result = await setTaskDone(id, checked);
      if (!result.ok) toast.error(result.error);
      else if (checked) toast.success(t(copy.doneToast));
    });
  }

  async function addTask(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.title.trim() || saving) return;
    setSaving(true);
    const ok = await submitWithPhotos({
      files: photos,
      folder: "tasks",
      t,
      save: ([photoPath]) =>
        createTask({ title: draft.title, bed: Number(draft.bed), priority: draft.priority, photoPath }),
    });
    setSaving(false);
    if (ok) {
      setDraft({ title: "", bed: "0", priority: "normal" });
      setPhotos([]);
      setOpen(false);
    }
  }

  return (
    <PageShell className="space-y-6">
      <SoftCard className="rounded-3xl px-6 py-8 sm:px-12">
        <div className="relative">
          <h2 className="text-center text-5xl font-extrabold sm:text-6xl">{t(copy.title)}</h2>
          <div className="mt-4 flex justify-center sm:absolute sm:top-1/2 sm:right-0 sm:mt-0 sm:-translate-y-1/2">
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button size="lg" variant="secondary" className="h-11 rounded-xl px-4 text-base font-bold shadow-soft">
                  <Plus aria-hidden /> {t(copy.add)}
                </Button>
              </DialogTrigger>
              <DialogContent>
                <form onSubmit={addTask} className="space-y-4">
                  <DialogHeader>
                    <DialogTitle>{t(copy.addTitle)}</DialogTitle>
                    <DialogDescription>{t(copy.addDesc)}</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-2">
                    <Label htmlFor="task-title">{t(copy.taskLabel)}</Label>
                    <Input
                      id="task-title"
                      required
                      value={draft.title}
                      placeholder={t(copy.taskPlaceholder)}
                      onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>{t(copy.bedLabel)}</Label>
                      <Select value={draft.bed} onValueChange={(v) => setDraft({ ...draft, bed: v })}>
                        <SelectTrigger className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">{t(copy.general)}</SelectItem>
                          {[1, 2, 3, 4].map((b) => (
                            <SelectItem key={b} value={String(b)}>
                              {t(common.bed)} {b}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>{t(copy.priorityLabel)}</Label>
                      <Select value={draft.priority} onValueChange={(v) => setDraft({ ...draft, priority: v })}>
                        <SelectTrigger className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="normal">{t(copy.normal)}</SelectItem>
                          <SelectItem value="high">{t(copy.doFirst)}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="task-photo">{t(copy.photo)}</Label>
                    <PhotoPicker id="task-photo" files={photos} onChange={setPhotos} />
                  </div>
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button type="button" variant="outline">
                        {t(common.cancel)}
                      </Button>
                    </DialogClose>
                    <Button type="submit" disabled={saving}>
                      {saving ? t(common.saving) : t(common.save)}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
        <Separator className="my-6" />

        {open_.length === 0 ? (
          <p className="py-10 text-center text-xl text-muted-foreground">{t(copy.empty)}</p>
        ) : (
          <ul className="space-y-8 py-2">
            {open_.map((task) => (
              <li key={task.id} className="flex items-start gap-6">
                <Checkbox
                  id={task.id}
                  checked={isDone(task)}
                  onCheckedChange={(c) => toggle(task.id, c === true)}
                  className="mt-1 size-12 rounded-lg border-2 shadow-sm [&_svg]:size-7"
                />
                <label htmlFor={task.id} className="min-w-0 flex-1 cursor-pointer">
                  <span className="block text-2xl font-bold sm:text-3xl">{pick(lang, task.title, task.titleEs)}</span>
                  <span className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                    {task.priority === "high" && (
                      <Badge className="bg-amber-100 font-bold text-amber-800">{t(copy.doFirst)}</Badge>
                    )}
                    {task.auto && (
                      <Badge variant="outline" className="gap-1" title={t(copy.autoHint)}>
                        <Sparkles className="size-3" aria-hidden />
                        {t(copy.auto)}
                      </Badge>
                    )}
                    <span>{bedLabel(task.beds, t)}</span>
                  </span>
                </label>
                {task.photoUrl && <TaskPhoto url={task.photoUrl} />}
                {role === "admin" && (
                  <DeleteButton
                    label={pick(lang, task.title, task.titleEs)}
                    onDelete={() => deleteTask(task.id)}
                    className="mt-2"
                  />
                )}
              </li>
            ))}
          </ul>
        )}
      </SoftCard>

      <SoftCard className="p-6 sm:px-10">
        <h3 className="flex items-center gap-2 text-xl font-bold">
          <CheckCircle2 className="size-5" aria-hidden />
          {t(copy.completed)}
        </h3>
        {done.length === 0 && <p className="mt-4 text-sm text-muted-foreground">{t(copy.noneDone)}</p>}
        <ul className="mt-4 divide-y divide-border">
          {done.map((task) => (
            <li key={task.id} className="flex items-center gap-4 py-3">
              <Checkbox
                checked
                onCheckedChange={(c) => toggle(task.id, c === true)}
                aria-label={pick(lang, task.title, task.titleEs)}
              />
              <div className="min-w-0 flex-1">
                <p className="text-muted-foreground line-through">{pick(lang, task.title, task.titleEs)}</p>
                <p className="text-xs text-muted-foreground">
                  {bedLabel(task.beds, t)} ·{" "}
                  {task.done && task.completedAt ? formatWhen(task.completedAt, lang) : t(common.justNow)}
                  {task.done && task.completedBy && ` ${t(copy.by)} ${task.completedBy}`}
                </p>
              </div>
              {task.photoUrl && <TaskPhoto url={task.photoUrl} small />}
              {role === "admin" && (
                <DeleteButton label={pick(lang, task.title, task.titleEs)} onDelete={() => deleteTask(task.id)} />
              )}
            </li>
          ))}
        </ul>
      </SoftCard>
    </PageShell>
  );
}

function TaskPhoto({ url, small = false }: { url: string; small?: boolean }) {
  const { t } = useLang();
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="shrink-0" title={t(common.openPhoto)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- short-lived signed Supabase URL */}
      <img
        src={url}
        alt={t(common.openPhoto)}
        className={small ? "size-10 rounded-md object-cover" : "size-16 rounded-xl object-cover ring-1 ring-border"}
      />
    </a>
  );
}
