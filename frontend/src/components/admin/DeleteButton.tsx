"use client";

export default function DeleteButton({
  action,
  confirmMessage = "Delete this item? This can't be undone.",
  itemLabel = "item",
}: {
  action: () => Promise<void>;
  confirmMessage?: string;
  itemLabel?: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(confirmMessage)) e.preventDefault();
      }}
    >
      <button
        type="submit"
        aria-label={`Delete ${itemLabel}`}
        title={`Delete ${itemLabel}`}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-red-400 transition-colors hover:bg-base hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M10 11v6m4-6v6M5.5 7l1 13h11l1-13M9 7V4h6v3" />
        </svg>
      </button>
    </form>
  );
}
