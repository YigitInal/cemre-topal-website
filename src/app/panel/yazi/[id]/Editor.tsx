"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { deleteArticle, saveArticle } from "../../actions";
import { slugify } from "@/lib/slug";
import { COVERS_BUCKET, coverUrl } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/browser";

// Metin editörü yalnızca tarayıcıda çalışır
const RichText = dynamic(() => import("./RichText").then((m) => m.RichText), {
  ssr: false,
  loading: () => <div className="min-h-[470px] border border-line bg-white" />,
});

export type EditorArticle = {
  id: string | null;
  title: string;
  slug: string;
  excerpt: string;
  bodyHtml: string;
  coverPath: string | null;
  status: "draft" | "published";
  publishedAt: string | null;
};

const input =
  "w-full border border-line bg-white px-4 py-3 text-base text-navy outline-none transition-colors focus:border-navy";

export function Editor({ initial }: { initial: EditorArticle }) {
  const router = useRouter();
  const [id, setId] = useState(initial.id);
  const [title, setTitle] = useState(initial.title);
  const [slug, setSlug] = useState(initial.slug);
  const [slugTouched, setSlugTouched] = useState(Boolean(initial.slug));
  const [excerpt, setExcerpt] = useState(initial.excerpt);
  const [coverPath, setCoverPath] = useState(initial.coverPath);
  const [status, setStatus] = useState(initial.status);
  const [dirty, setDirty] = useState(false);
  const [message, setMessage] = useState<{
    kind: "ok" | "error";
    text: string;
  } | null>(null);
  const [pending, startTransition] = useTransition();
  const [uploading, setUploading] = useState(false);

  const htmlRef = useRef(initial.bodyHtml);

  // Kaydedilmemiş değişiklik varken sayfadan çıkarken uyar
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function change<T>(setter: (v: T) => void) {
    return (v: T) => {
      setter(v);
      setDirty(true);
      setMessage(null);
    };
  }

  function onTitle(v: string) {
    change(setTitle)(v);
    if (!slugTouched) setSlug(slugify(v));
  }

  function save(nextStatus: "draft" | "published") {
    setMessage(null);
    startTransition(async () => {
      const res = await saveArticle({
        id,
        title,
        slug,
        excerpt,
        bodyHtml: htmlRef.current,
        coverPath,
        status: nextStatus,
      });
      if (!res.ok) {
        setMessage({ kind: "error", text: res.error });
        return;
      }
      setStatus(nextStatus);
      setDirty(false);
      setMessage({
        kind: "ok",
        text:
          nextStatus === "published"
            ? status === "published"
              ? "Değişiklikler yayına alındı."
              : "Yazı yayınlandı."
            : status === "published"
              ? "Yazı yayından kaldırıldı, taslak olarak saklanıyor."
              : "Taslak kaydedildi.",
      });
      if (!id) {
        setId(res.id);
        router.replace(`/panel/yazi/${res.id}`);
      }
    });
  }

  function remove() {
    if (!id) return;
    if (!window.confirm("Bu yazı kalıcı olarak silinecek. Emin misiniz?"))
      return;
    startTransition(async () => {
      setDirty(false);
      const res = await deleteArticle(id);
      if (res && !res.ok) setMessage({ kind: "error", text: res.error });
    });
  }

  async function uploadCover(file: File) {
    setUploading(true);
    setMessage(null);
    try {
      const blob = await resizeImage(file, 2000);
      const path = `${new Date().getFullYear()}/${crypto.randomUUID()}.jpg`;
      const { error } = await createClient()
        .storage.from(COVERS_BUCKET)
        .upload(path, blob, {
          contentType: "image/jpeg",
          cacheControl: "31536000",
        });
      if (error) throw error;
      change(setCoverPath)(path);
    } catch {
      setMessage({
        kind: "error",
        text: "Görsel yüklenemedi. JPG veya PNG bir dosya deneyin.",
      });
    } finally {
      setUploading(false);
    }
  }

  const cover = coverUrl(coverPath);
  const isPublished = status === "published";

  return (
    <div className="wrap flex flex-col gap-8 py-10 md:py-14">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link href="/panel" className="text-sm text-muted hover:text-bronze">
          ← Tüm yazılar
        </Link>
        <span
          className={`text-[12px] font-semibold uppercase tracking-[0.12em] ${isPublished ? "text-bronze" : "text-subtle"}`}
        >
          {isPublished ? "Yayında" : "Taslak"}
          {dirty && (
            <span className="ml-3 normal-case tracking-normal text-subtle">
              · kaydedilmemiş değişiklikler
            </span>
          )}
        </span>
      </div>

      <div className="flex flex-wrap items-start gap-x-12 gap-y-10">
        {/* Sol: başlık + metin */}
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-6">
          <label className="sr-only" htmlFor="ed-title">
            Başlık
          </label>
          <textarea
            id="ed-title"
            value={title}
            onChange={(e) => onTitle(e.target.value.replace(/\n/g, " "))}
            placeholder="Yazının başlığı"
            rows={2}
            className="heading w-full resize-none border-0 border-b border-line bg-transparent pb-4 text-[34px] leading-[1.15] outline-none placeholder:text-fog focus:border-navy md:text-[44px]"
          />
          <RichText
            initialHtml={initial.bodyHtml}
            onChange={(html) => {
              htmlRef.current = html;
              setDirty(true);
              setMessage(null);
            }}
          />
        </div>

        {/* Sağ: yayın ayarları */}
        <aside className="flex min-w-0 flex-[1_1_300px] flex-col gap-7 md:sticky md:top-6 md:max-w-[360px]">
          <div className="flex flex-col gap-3 border-t border-navy pt-6">
            {isPublished ? (
              <>
                <button
                  type="button"
                  disabled={pending || uploading}
                  onClick={() => save("published")}
                  className="btn disabled:opacity-60"
                >
                  {pending ? "Kaydediliyor…" : "Değişiklikleri yayınla"}
                </button>
                <button
                  type="button"
                  disabled={pending}
                  onClick={() => save("draft")}
                  className="ulink self-start text-sm text-muted"
                >
                  Yayından kaldır
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  disabled={pending || uploading}
                  onClick={() => save("published")}
                  className="btn disabled:opacity-60"
                >
                  {pending ? "Kaydediliyor…" : "Yayınla"}
                </button>
                <button
                  type="button"
                  disabled={pending || uploading}
                  onClick={() => save("draft")}
                  className="border border-navy px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white disabled:opacity-60"
                >
                  Taslak olarak kaydet
                </button>
              </>
            )}
            {message && (
              <p
                role={message.kind === "error" ? "alert" : "status"}
                className={`text-sm ${message.kind === "error" ? "text-[#9b2c2c]" : "text-bronze"}`}
              >
                {message.text}
              </p>
            )}
            <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-sm">
              {id && (
                <Link
                  href={`/panel/onizleme/${id}`}
                  target="_blank"
                  className="ulink text-navy"
                >
                  Önizle ↗
                </Link>
              )}
              {id && isPublished && (
                <Link
                  href={`/makaleler/${slug}`}
                  target="_blank"
                  className="ulink text-navy"
                >
                  Sitede gör ↗
                </Link>
              )}
            </div>
            {id && dirty && (
              <p className="text-[12px] text-subtle">
                Önizleme son kaydedilen hali gösterir.
              </p>
            )}
          </div>

          <Field
            label="Kısa özet"
            hint="Yazı listesinde ve başlığın altında görünür. 1–2 cümle."
          >
            <textarea
              value={excerpt}
              onChange={(e) => change(setExcerpt)(e.target.value)}
              rows={3}
              maxLength={300}
              className={`${input} resize-y`}
            />
          </Field>

          <Field
            label="Kapak görseli"
            hint={
              cover ? undefined : "Yüklenmezse varsayılan görsel kullanılır."
            }
          >
            {cover && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={cover}
                alt=""
                className="aspect-video w-full border border-line object-cover"
              />
            )}
            <div className="flex flex-wrap items-center gap-4">
              <label className="cursor-pointer border border-navy px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white">
                {uploading ? "Yükleniyor…" : cover ? "Değiştir" : "Görsel seç"}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="sr-only"
                  disabled={uploading}
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) uploadCover(f);
                    e.target.value = "";
                  }}
                />
              </label>
              {cover && (
                <button
                  type="button"
                  onClick={() => change(setCoverPath)(null)}
                  className="ulink text-sm text-muted"
                >
                  Kaldır
                </button>
              )}
            </div>
          </Field>

          <Field label="Bağlantı adresi" hint={`/makaleler/${slug || "…"}`}>
            <input
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                change(setSlug)(
                  slugify(e.target.value) +
                    (e.target.value.endsWith("-") ? "-" : ""),
                );
              }}
              onBlur={() => setSlug((s) => slugify(s))}
              className={input}
              spellCheck={false}
            />
          </Field>

          {id && (
            <button
              type="button"
              onClick={remove}
              disabled={pending}
              className="self-start pt-4 text-sm text-[#9b2c2c] hover:underline"
            >
              Yazıyı sil
            </button>
          )}
        </aside>
      </div>
    </div>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2.5">
      <span className="text-[13px] font-semibold text-navy">{label}</span>
      {children}
      {hint && (
        <span className="break-all text-[12px] leading-relaxed text-subtle">
          {hint}
        </span>
      )}
    </div>
  );
}

/** Telefon fotoğrafları gibi büyük görselleri yüklemeden önce küçültür (en uzun kenar maxSide px, JPEG). */
async function resizeImage(file: File, maxSide: number): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("blob"))),
      "image/jpeg",
      0.85,
    ),
  );
}
