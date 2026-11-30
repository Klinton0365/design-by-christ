"use client";

import { useTransition } from "react";

type ProjectImage = { id: number; image_url: string; is_cover: boolean };

export default function ImageGallery({
  images,
  setCoverAction,
  deleteAction,
}: {
  images: ProjectImage[];
  setCoverAction: (imageId: number) => Promise<void>;
  deleteAction: (imageId: number) => Promise<void>;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <div className="flex flex-col gap-5">
      <h2 className="font-heading text-[22px] text-ivory">Gallery</h2>
      {images.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {images.map((image) => (
            <div key={image.id} className="flex flex-col gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image.image_url} alt="" className="h-[120px] w-full rounded-xl border border-border object-cover" />
              <div className="flex items-center justify-between font-body text-[13px]">
                {image.is_cover ? <span className="text-gold">Cover</span> : <button type="button" disabled={isPending} onClick={() => startTransition(() => setCoverAction(image.id))} className="text-body hover:text-gold">Set as cover</button>}
                <button type="button" disabled={isPending} onClick={() => {
                  if (confirm("Remove this image?")) startTransition(() => deleteAction(image.id));
                }} className="text-red-400 hover:text-red-300">Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
