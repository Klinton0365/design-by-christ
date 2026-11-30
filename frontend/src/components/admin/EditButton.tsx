import Link from "next/link";

export default function EditButton({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      aria-label={`Edit ${label}`}
      title={`Edit ${label}`}
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-gold transition-colors hover:bg-base hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 2.651 2.651M4 20l4.2-.84L19.1 8.26a1.875 1.875 0 0 0-2.65-2.65L5.55 16.51 4 20Z" />
      </svg>
    </Link>
  );
}
