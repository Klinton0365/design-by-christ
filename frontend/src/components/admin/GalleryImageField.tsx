"use client";

import { useEffect, useRef, useState } from "react";

type PreviewFile = { name: string; url: string };

export default function GalleryImageField({ label = "Add gallery images", name = "images" }: { label?: string; name?: string }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [previews, setPreviews] = useState<PreviewFile[]>([]);

  useEffect(() => () => {
    previews.forEach((preview) => URL.revokeObjectURL(preview.url));
  }, [previews]);

  useEffect(() => {
    const form = inputRef.current?.form;
    const resetPreviews = () => setPreviews([]);
    form?.addEventListener("reset", resetPreviews);
    return () => form?.removeEventListener("reset", resetPreviews);
  }, []);

  return (
    <div className="flex flex-col gap-3">
      <span className="font-body text-[14px] text-body">{label}</span>
      <input
        ref={inputRef}
        type="file"
        name={name}
        accept="image/*"
        multiple
        className="sr-only"
        onChange={(event) => {
          const files = Array.from(event.currentTarget.files ?? []);
          setPreviews(files.map((file) => ({ name: file.name, url: URL.createObjectURL(file) })));
        }}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="inline-flex w-fit items-center gap-2 rounded-xl border border-border bg-base px-4 py-3 font-body text-[14px] font-medium text-ivory transition-colors hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
          <path d="M12 16V4m0 0L7 9m5-5 5 5M5 14v5h14v-5" />
        </svg>
        {previews.length ? "Choose different images" : "Choose images"}
      </button>

      {previews.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {previews.map((preview) => (
            <div key={`${preview.name}-${preview.url}`} className="min-w-0 overflow-hidden rounded-xl border border-border bg-surface">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={preview.url} alt={`Preview of ${preview.name}`} className="h-28 w-full object-cover" />
              <p className="truncate px-2 py-2 font-body text-[11px] text-body" title={preview.name}>{preview.name}</p>
            </div>
          ))}
        </div>
      )}
      <p className="font-body text-[12px] text-body">{previews.length ? `${previews.length} image${previews.length === 1 ? "" : "s"} selected` : "You can select more than one image."}</p>
    </div>
  );
}
