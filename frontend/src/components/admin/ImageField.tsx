"use client";

import { useEffect, useRef, useState } from "react";

export default function ImageField({
  label,
  name,
  defaultImageUrl,
}: {
  label: string;
  name: string;
  defaultImageUrl?: string | null;
}) {
  const [preview, setPreview] = useState<string | null>(defaultImageUrl ?? null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => () => {
    if (preview?.startsWith("blob:")) URL.revokeObjectURL(preview);
  }, [preview]);

  useEffect(() => {
    const form = inputRef.current?.form;
    const resetPreview = () => setPreview(defaultImageUrl ?? null);
    form?.addEventListener("reset", resetPreview);
    return () => form?.removeEventListener("reset", resetPreview);
  }, [defaultImageUrl]);

  return (
    <div className="flex flex-col gap-3">
      <span className="font-body text-[14px] text-body">{label}</span>
      {preview && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={preview}
          alt=""
          className="h-[160px] w-[240px] rounded-xl border border-border object-cover"
        />
      )}
      <input
        ref={inputRef}
        type="file"
        name={name}
        accept="image/*"
        className="sr-only"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) setPreview(URL.createObjectURL(file));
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
        {preview ? "Choose a different image" : "Choose image"}
      </button>
    </div>
  );
}
