"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ImagePlus, LayoutGrid, Plus, Sprout, SquareKanban } from "lucide-react";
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
import { DeleteButton } from "@/components/oasis/delete-button";
import { PageShell, SoftCard } from "@/components/oasis/page-shell";
import { PhotoPicker } from "@/components/oasis/photo-picker";
import {
  addGalleryPhotos,
  createObservation,
  deleteGalleryPhoto,
  deleteObservation,
} from "@/lib/actions/observations";
import { formatWhen } from "@/lib/format";
import {
  pick,
  type GalleryItem,
  type MemberRole,
  type ObservationItem,
  type ObservationStage,
} from "@/lib/garden-types";
import { stageLabels } from "@/lib/mock-data";
import { useLang } from "@/lib/i18n";
import { common } from "@/lib/nav";
import { submitWithPhotos } from "@/lib/submit";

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
  author: { en: "Your name (optional)", es: "Tu nombre (opcional)" },
  authorPh: { en: "e.g. Ms. Lopez's class", es: "ej. La clase de la Sra. López" },
  upload: { en: "Upload photos", es: "Subir fotos" },
  uploadDesc: {
    en: "Add one or more photos with a short caption. Photos are only visible to logged-in volunteers.",
    es: "Agrega una o más fotos con una descripción corta. Solo los voluntarios con sesión iniciada pueden verlas.",
  },
  caption: { en: "Caption", es: "Descripción" },
  captionPh: { en: "e.g. Harvest day", es: "ej. Día de cosecha" },
  pickPhotos: { en: "Choose at least one photo.", es: "Elige al menos una foto." },
  emptyColumn: { en: "Nothing here yet.", es: "Nada por aquí todavía." },
  emptyGallery: {
    en: "No photos yet. Upload the first one, or add a photo to an observation.",
    es: "Todavía no hay fotos. Sube la primera o agrega una foto a una observación.",
  },
  galleryHint: {
    en: "Photos from volunteers and students — great for lessons and for seeing how the garden changes over time.",
    es: "Fotos de voluntarios y estudiantes: perfectas para clases y para ver cómo cambia el jardín con el tiempo.",
  },
};

const stages: ObservationStage[] = ["seed", "growth", "harvest"];

function ObservationCard({ o, role }: { o: ObservationItem; role: MemberRole }) {
  const { t, lang } = useLang();
  const tags = lang === "es" && o.tagsEs.length > 0 ? o.tagsEs : o.tags;
  const plant = pick(lang, o.plant, o.plantEs);
  return (
    <article className="flex flex-col rounded-3xl bg-[#f6f6f6] p-5 shadow-[inset_0_2px_3px_rgb(0_0_0/0.12)] ring-1 ring-black/5">
      {o.photoUrl && (
        <a href={o.photoUrl} target="_blank" rel="noopener noreferrer" className="-mx-1 -mt-1 mb-4 block">
          {/* eslint-disable-next-line @next/next/no-img-element -- short-lived signed Supabase URL */}
          <img src={o.photoUrl} alt={plant} className="aspect-video w-full rounded-2xl object-cover" />
        </a>
      )}
      <div className="flex items-start justify-between gap-2">
        <h3 className="flex items-center gap-2 text-2xl font-extrabold">
          <Sprout className="size-6 shrink-0" aria-hidden />
          {plant}
        </h3>
        {role === "admin" && (
          <DeleteButton label={`${plant}: ${pick(lang, o.title, o.titleEs)}`} onDelete={() => deleteObservation(o.id)} />
        )}
      </div>
      <p className="mt-2 text-lg font-medium">{pick(lang, o.title, o.titleEs)}</p>
      {o.note && (
        <p className="mt-2 line-clamp-3 text-sm whitespace-pre-line text-muted-foreground">
          {pick(lang, o.note, o.noteEs)}
        </p>
      )}
      {tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag} className="rounded-full bg-[#c7e3a9] px-3 py-0.5 text-sm text-primary">
              {tag}
            </span>
          ))}
        </div>
      )}
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-black/10 pt-3 text-sm">
        <span className="text-muted-foreground">{formatWhen(o.createdAt, lang)}</span>
        <span className="truncate font-medium text-foreground">{o.author}</span>
      </div>
    </article>
  );
}

export function ObservationsView({
  observations,
  gallery,
  role,
}: {
  observations: ObservationItem[];
  gallery: GalleryItem[];
  role: MemberRole;
}) {
  const { t, lang } = useLang();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState({ plant: "", title: "", stage: "growth", note: "", tags: "", author: "" });
  const [photos, setPhotos] = useState<File[]>([]);
  const [saving, setSaving] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [caption, setCaption] = useState("");
  const [galleryFiles, setGalleryFiles] = useState<File[]>([]);

  async function addObservation(e: React.FormEvent) {
    e.preventDefault();
    if (saving) return;
    setSaving(true);
    const ok = await submitWithPhotos({
      files: photos,
      folder: "observations",
      t,
      save: ([photoPath]) => createObservation({ ...draft, photoPath }),
    });
    setSaving(false);
    if (ok) {
      setDraft({ plant: "", title: "", stage: "growth", note: "", tags: "", author: "" });
      setPhotos([]);
      setOpen(false);
    }
  }

  async function uploadToGallery(e: React.FormEvent) {
    e.preventDefault();
    if (saving) return;
    if (galleryFiles.length === 0) {
      toast.error(t(copy.pickPhotos));
      return;
    }
    setSaving(true);
    const ok = await submitWithPhotos({
      files: galleryFiles,
      folder: "gallery",
      t,
      save: (photoPaths) => addGalleryPhotos({ caption, photoPaths }),
    });
    setSaving(false);
    if (ok) {
      setCaption("");
      setGalleryFiles([]);
      setUploadOpen(false);
    }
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
                <div className="space-y-2">
                  <Label htmlFor="obs-author">{t(copy.author)}</Label>
                  <Input
                    id="obs-author"
                    placeholder={t(copy.authorPh)}
                    value={draft.author}
                    onChange={(e) => setDraft({ ...draft, author: e.target.value })}
                  />
                </div>
                <PhotoPicker id="obs-photo" files={photos} onChange={setPhotos} label={t(copy.photo)} />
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
                    <ObservationCard key={o.id} o={o} role={role} />
                  ))}
                {!observations.some((o) => o.stage === stage) && (
                  <p className="pb-4 text-center text-muted-foreground">{t(copy.emptyColumn)}</p>
                )}
              </SoftCard>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="gallery">
          <SoftCard className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="max-w-2xl text-muted-foreground">{t(copy.galleryHint)}</p>
              <Dialog open={uploadOpen} onOpenChange={setUploadOpen}>
                <DialogTrigger asChild>
                  <Button variant="secondary" className="rounded-xl">
                    <ImagePlus aria-hidden /> {t(copy.upload)}
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <form onSubmit={uploadToGallery} className="space-y-4">
                    <DialogHeader>
                      <DialogTitle>{t(copy.upload)}</DialogTitle>
                      <DialogDescription>{t(copy.uploadDesc)}</DialogDescription>
                    </DialogHeader>
                    <PhotoPicker id="gallery-photos" files={galleryFiles} onChange={setGalleryFiles} multiple />
                    <div className="space-y-2">
                      <Label htmlFor="gallery-caption">{t(copy.caption)}</Label>
                      <Input
                        id="gallery-caption"
                        required
                        placeholder={t(copy.captionPh)}
                        value={caption}
                        onChange={(e) => setCaption(e.target.value)}
                      />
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
            {gallery.length === 0 ? (
              <p className="py-12 text-center text-muted-foreground">{t(copy.emptyGallery)}</p>
            ) : (
              <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
                {gallery.map((p) => {
                  const text = pick(lang, p.caption, p.captionEs);
                  return (
                    <figure key={p.key} className="overflow-hidden rounded-2xl ring-1 ring-border">
                      <a href={p.photoUrl} target="_blank" rel="noopener noreferrer" title={t(common.openPhoto)}>
                        {/* eslint-disable-next-line @next/next/no-img-element -- short-lived signed Supabase URL */}
                        <img src={p.photoUrl} alt={text} loading="lazy" className="aspect-square w-full object-cover" />
                      </a>
                      <figcaption className="flex items-start justify-between gap-1 p-2 text-sm">
                        <span className="min-w-0">
                          <span className="line-clamp-2">{text}</span>
                          <span className="block text-xs text-muted-foreground">{formatWhen(p.createdAt, lang)}</span>
                        </span>
                        {role === "admin" && p.source === "gallery" && (
                          <DeleteButton label={text} onDelete={() => deleteGalleryPhoto(p.id)} className="-mt-1 -mr-1" />
                        )}
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            )}
          </SoftCard>
        </TabsContent>
      </Tabs>
    </PageShell>
  );
}
