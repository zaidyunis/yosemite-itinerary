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
      setMessage("Cloudinary not configured.");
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
      setMessage(`${uploaded.length} added.`);
      await refreshList();
    } catch {
      setMessage("Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-20">
      <section>
        <p className="label">Mood</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {moodBoard.map((img) => (
            <figure key={img.id}>
              <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            </figure>
          ))}
        </div>
      </section>

      <section>
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
          <div>
            <p className="label">Trip roll</p>
            <h2 className="font-display mt-2 text-3xl tracking-tight">
              Uploads
            </h2>
          </div>
          <label className="btn-accent cursor-pointer">
            {uploading ? "Uploading…" : "Upload"}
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
          <p className="mt-4 text-sm text-sage">
            Set Cloudinary env vars to enable uploads.
          </p>
        ) : null}

        {message ? (
          <p className="mt-4 text-sm text-sage">{message}</p>
        ) : null}

        {tripRoll.length === 0 ? (
          <p className="mt-10 text-sage">No shots yet.</p>
        ) : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tripRoll.map((img) => (
              <figure key={img.public_id}>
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
