"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Camera, ImagePlus, LayoutGrid, Plus, Sprout, SquareKanban } from "lucide-react";
import { Button } from "@/components/ui/button";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { ImagePlaceholder } from "@/components/oasis/image-placeholder";
import { PageShell, SoftCard } from "@/components/oasis/page-shell";
import {
  galleryPhotos,
  initialObservations,
  stageLabels,
  type Observation,
  type ObservationStage,
} from "@/lib/mock-data";
import { useLang } from "@/lib/i18n";
import { common } from "@/lib/nav";

const copy = {
  board: { en: "Board", es: "Tablero" },
  gallery: { en: "Gallery", es: "Galería" },
  add: { en: "New observation", es: "Nueva observación" },
  addDesc: {
    en: "Share what you noticed so the next volunteer or student knows what's happening.",
    es: "Comparte lo que notaste para que el próximo voluntario o estudiante sepa qué está pasando.",
  },
  plant: { en: "Plant", es: "Planta" },
  plantPh: { en: "e.g. Zucchini", es: "ej. Calabacita" },
  headline: { en: "What's happening?", es: "¿Qué está pasando?" },
  headlinePh: { en: "e.g. First flowers", es: "ej. Primeras flores" },
  stage: { en: "Stage", es: "Etapa" },
  notes: { en: "Notes", es: "Notas" },
  tags: { en: "Tags (comma separated)", es: "Etiquetas (separadas por comas)" },
  photo: { en: "Add a photo", es: "Agregar una foto" },
  justNow: { en: "Just now", es: "Ahora mismo" },
  you: { en: "You", es: "Tú" },
  upload: { en: "Upload photos", es: "Subir fotos" },
  galleryHint: {
    en: "Photos from volunteers and students — great for lessons and for seeing how the garden changes over time.",
    es: "Fotos de voluntarios y estudiantes: perfectas para clases y para ver cómo cambia el jardín con el tiempo.",
  },
};

const stages: ObservationStage[] = ["seed", "growth", "harvest"];

function ObservationCard({ o }: { o: Observation }) {
  const { t } = useLang();
  return (
    <article className="flex flex-col rounded-3xl bg-[#f6f6f6] p-5 shadow-[inset_0_2px_3px_rgb(0_0_0/0.12)] ring-1 ring-black/5">
      <h3 className="flex items-center gap-2 text-2xl font-extrabold">
        <Sprout className="size-6 shrink-0" aria-hidden />
        {t(o.plant)}
      </h3>
      <p className="mt-2 text-lg font-medium">{t(o.title)}</p>
      <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{t(o.note)}</p>
      {o.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {o.tags.map((tag, i) => (
            <span key={i} className="rounded-full bg-[#c7e3a9] px-3 py-0.5 text-sm text-primary">
              {t(tag)}
            </span>
          ))}
        </div>
      )}
      <div className="mt-5 flex items-center justify-between border-t border-black/10 pt-3 text-sm">
        <span className="text-muted-foreground">{t(o.time)}</span>
        <span className="font-medium text-foreground">{o.author}</span>
      </div>
    </article>
  );
}

export default function ObservationsPage() {
  const { t } = useLang();
  const [observations, setObservations] = useState<Observation[]>(initialObservations);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState({ plant: "", title: "", stage: "growth", note: "", tags: "" });

  function addObservation(e: React.FormEvent) {
    e.preventDefault();
    const same = (s: string) => ({ en: s, es: s });
    setObservations((prev) => [
      {
        id: crypto.randomUUID(),
        stage: draft.stage as ObservationStage,
        plant: same(draft.plant),
        title: same(draft.title),
        note: same(draft.note),
        tags: draft.tags
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean)
          .map(same),
        time: copy.justNow,
        author: t(copy.you),
      },
      ...prev,
    ]);
    setDraft({ plant: "", title: "", stage: "growth", note: "", tags: "" });
    setOpen(false);
    toast.success(t(common.prototypeToast));
  }

  return (
    <PageShell className="max-w-7xl">
      <Tabs defaultValue="board">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <TabsList className="bg-accent">
            <TabsTrigger value="board" className="gap-1.5 px-4">
              <SquareKanban className="size-4" aria-hidden /> {t(copy.board)}
            </TabsTrigger>
            <TabsTrigger value="gallery" className="gap-1.5 px-4">
              <LayoutGrid className="size-4" aria-hidden /> {t(copy.gallery)}
            </TabsTrigger>
          </TabsList>

          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="lg" className="h-10 rounded-xl px-4 font-bold">
                <Plus aria-hidden /> {t(copy.add)}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <form onSubmit={addObservation} className="space-y-4">
                <DialogHeader>
                  <DialogTitle>{t(copy.add)}</DialogTitle>
                  <DialogDescription>{t(copy.addDesc)}</DialogDescription>
                </DialogHeader>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="obs-plant">{t(copy.plant)}</Label>
                    <Input
                      id="obs-plant"
                      required
                      placeholder={t(copy.plantPh)}
                      value={draft.plant}
                      onChange={(e) => setDraft({ ...draft, plant: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>{t(copy.stage)}</Label>
                    <Select value={draft.stage} onValueChange={(v) => setDraft({ ...draft, stage: v })}>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {stages.map((s) => (
                          <SelectItem key={s} value={s}>
                            {t(stageLabels[s])}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="obs-title">{t(copy.headline)}</Label>
                  <Input
                    id="obs-title"
                    required
                    placeholder={t(copy.headlinePh)}
                    value={draft.title}
                    onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="obs-note">{t(copy.notes)}</Label>
                  <Textarea
                    id="obs-note"
                    rows={3}
                    value={draft.note}
                    onChange={(e) => setDraft({ ...draft, note: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="obs-tags">{t(copy.tags)}</Label>
                  <Input
                    id="obs-tags"
                    placeholder="Watered, Blooming"
                    value={draft.tags}
                    onChange={(e) => setDraft({ ...draft, tags: e.target.value })}
                  />
                </div>
                <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-input p-3 text-sm text-muted-foreground hover:bg-muted">
                  <Camera className="size-4" aria-hidden /> {t(copy.photo)}
                  <input type="file" accept="image/*" className="sr-only" />
                </label>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button type="button" variant="outline">
                      {t(common.cancel)}
                    </Button>
                  </DialogClose>
                  <Button type="submit">{t(common.save)}</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <TabsContent value="board">
          <div className="grid gap-5 lg:grid-cols-3">
            {stages.map((stage) => (
              <SoftCard key={stage} className="flex flex-col gap-4 rounded-3xl p-5">
                <h2 className="flex items-center justify-center py-4 text-center text-4xl leading-tight font-extrabold text-balance lg:min-h-36">
                  {t(stageLabels[stage])}
                </h2>
                {observations
                  .filter((o) => o.stage === stage)
                  .map((o) => (
                    <ObservationCard key={o.id} o={o} />
                  ))}
              </SoftCard>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="gallery">
          <SoftCard className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="max-w-2xl text-muted-foreground">{t(copy.galleryHint)}</p>
              <Button
                variant="secondary"
                className="rounded-xl"
                onClick={() => toast.success(t(common.prototypeToast))}
              >
                <ImagePlus aria-hidden /> {t(copy.upload)}
              </Button>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
              {galleryPhotos.map((p) => (
                <figure key={p.id} className="overflow-hidden rounded-2xl ring-1 ring-border">
                  <ImagePlaceholder className="aspect-square" tint={p.tint} label="" />
                  <figcaption className="p-2 text-sm">{t(p.caption)}</figcaption>
                </figure>
              ))}
            </div>
          </SoftCard>
        </TabsContent>
      </Tabs>
    </PageShell>
  );
}
