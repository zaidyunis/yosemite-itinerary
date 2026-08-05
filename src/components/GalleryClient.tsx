"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { CLOUDINARY_TAG, moodBoard } from "@/data/gallery";

type CloudImage = {
  public_id: string;
  version?: number;
  format?: string;
  secure_url?: string;
};

const LOCAL_KEY = "yosetahoe-uploads";

function cloudName() {
  return process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "";
}

function uploadPreset() {
  return process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET ?? "";
}

function toUrl(img: CloudImage): string {
  if (img.secure_url) return img.secure_url;
  const name = cloudName();
  const version = img.version ? `v${img.version}/` : "";
  const format = img.format ? `.${img.format}` : "";
  return `https://res.cloudinary.com/${name}/image/upload/${version}${img.public_id}${format}`;
}

export function GalleryClient() {
  const [tripRoll, setTripRoll] = useState<CloudImage[]>([]);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const configured = Boolean(cloudName() && uploadPreset());

  const mergeLocal = useCallback((remote: CloudImage[]) => {
    try {
      const raw = localStorage.getItem(LOCAL_KEY);
      const local: CloudImage[] = raw ? JSON.parse(raw) : [];
      const byId = new Map<string, CloudImage>();
      for (const img of [...local, ...remote]) {
        byId.set(img.public_id, img);
      }
      return Array.from(byId.values());
    } catch {
      return remote;
    }
  }, []);

  const refreshList = useCallback(async () => {
    const name = cloudName();
    if (!name) {
      setTripRoll(mergeLocal([]));
      return;
    }
    try {
      const res = await fetch(
        `https://res.cloudinary.com/${name}/image/list/${CLOUDINARY_TAG}.json`,
        { cache: "no-store" },
      );
      if (!res.ok) {
        setTripRoll(mergeLocal([]));
        return;
      }
      const data = await res.json();
      setTripRoll(mergeLocal(data.resources ?? []));
    } catch {
      setTripRoll(mergeLocal([]));
    }
  }, [mergeLocal]);

  useEffect(() => {
    refreshList();
  }, [refreshList]);

  async function onUpload(fileList: FileList | null) {
    if (!fileList?.length) return;
    if (!configured) {
      setMessage("Add Cloudinary env vars to enable uploads.");
      return;
    }

    setUploading(true);
    setMessage(null);

    try {
      const uploaded: CloudImage[] = [];
      for (const file of Array.from(fileList)) {
        const body = new FormData();
        body.append("file", file);
        body.append("upload_preset", uploadPreset());
        body.append("tags", CLOUDINARY_TAG);
        body.append("folder", CLOUDINARY_TAG);

        const res = await fetch(
          `https://api.cloudinary.com/v1_1/${cloudName()}/image/upload`,
          { method: "POST", body },
        );
        if (!res.ok) throw new Error("Upload failed");
        const json = await res.json();
        uploaded.push({
          public_id: json.public_id,
          version: json.version,
          format: json.format,
          secure_url: json.secure_url,
        });
      }

      const existingRaw = localStorage.getItem(LOCAL_KEY);
      const existing: CloudImage[] = existingRaw
        ? JSON.parse(existingRaw)
        : [];
      localStorage.setItem(
        LOCAL_KEY,
        JSON.stringify([...uploaded, ...existing]),
      );
      setMessage(`Added ${uploaded.length} shot${uploaded.length > 1 ? "s" : ""} to the roll.`);
      await refreshList();
    } catch {
      setMessage("Upload failed — check the unsigned preset and try again.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-14">
      <section>
        <h2 className="font-display text-2xl tracking-[0.12em] text-pine">
          Mood board
        </h2>
        <p className="mt-2 max-w-xl text-ink-soft">
          Pre-trip atmosphere. Replace these with your own frames in{" "}
          <code className="text-sm">src/data/gallery.ts</code> whenever.
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {moodBoard.map((img, i) => (
            <figure
              key={img.id}
              className="animate-polaroid bg-paper-warm p-3 pb-8 shadow-[4px_6px_0_rgba(28,26,23,0.12)]"
              style={
                {
                  animationDelay: `${i * 70}ms`,
                  "--tilt": `${(i % 2 === 0 ? -2 : 2) + (i % 3) * 0.4}deg`,
                } as React.CSSProperties
              }
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-granite/20">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <figcaption className="font-stamp mt-3 text-center text-xl text-stamp">
                {img.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl tracking-[0.12em] text-pine">
              Trip roll
            </h2>
            <p className="mt-2 max-w-xl text-ink-soft">
              Mid-trip uploads from everyone&apos;s phones. Tagged{" "}
              <span className="font-stamp text-xl text-stamp">
                {CLOUDINARY_TAG}
              </span>
              .
            </p>
          </div>
          <label className="font-display cursor-pointer bg-pine px-4 py-3 text-xs tracking-[0.16em] text-paper-warm transition-colors hover:bg-pine-deep">
            {uploading ? "Uploading…" : "Add photos"}
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              disabled={uploading || !configured}
              onChange={(e) => {
                void onUpload(e.target.files);
                e.target.value = "";
              }}
            />
          </label>
        </div>

        {!configured ? (
          <p className="mt-4 border border-stamp/30 bg-film-soft/20 px-4 py-3 text-sm text-ink-soft">
            Set{" "}
            <code>NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME</code> and{" "}
            <code>NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET</code> to unlock
            uploads. See the README.
          </p>
        ) : null}

        {message ? (
          <p className="font-stamp mt-3 text-xl text-stamp">{message}</p>
        ) : null}

        {tripRoll.length === 0 ? (
          <p className="mt-8 text-ink-soft">
            No trip shots yet — be the first to drop a frame.
          </p>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tripRoll.map((img, i) => (
              <figure
                key={img.public_id}
                className="animate-polaroid bg-paper-warm p-3 pb-6 shadow-[4px_6px_0_rgba(28,26,23,0.12)]"
                style={
                  {
                    animationDelay: `${i * 50}ms`,
                    "--tilt": `${i % 2 === 0 ? 1.5 : -1.8}deg`,
                  } as React.CSSProperties
                }
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={toUrl(img)}
                  alt="Trip upload"
                  className="aspect-[4/5] w-full object-cover"
                />
              </figure>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
