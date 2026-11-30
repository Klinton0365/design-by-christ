"use client";

import { useTransition } from "react";

type ServiceImage = { id: number; image_url: string };

export default function ImageGallery({
  images,
  deleteAction,
}: {
  images: ServiceImage[];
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
              <div className="flex justify-end font-body text-[13px]">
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
