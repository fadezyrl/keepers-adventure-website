"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

const DIFFICULTIES = ["", "easy", "moderate", "hard", "extreme"];

type AdventureFiltersProps = {
  searchPlaceholder?: string;
  filterLabel?: string;
  searchingLabel?: string;
  allDifficultiesLabel?: string;
};

export const AdventureFilters = ({
  searchPlaceholder = "Search by name or location",
  filterLabel = "Filter",
  searchingLabel = "Searching…",
  allDifficultiesLabel = "All difficulties",
}: AdventureFiltersProps): React.ReactElement => {
  const router = useRouter();
  const params = useSearchParams();
  const [pending, startTransition] = useTransition();
  const q = params.get("q") || "";
  const difficulty = params.get("difficulty") || "";

  const update = (next: { q?: string; difficulty?: string }): void => {
    const search = new URLSearchParams();
    const nextQ = next.q ?? q;
    const nextDiff = next.difficulty ?? difficulty;
    if (nextQ.trim()) search.set("q", nextQ.trim());
    if (nextDiff) search.set("difficulty", nextDiff);
    const qs = search.toString();
    startTransition(() => {
      router.push(qs ? `/adventures?${qs}` : "/adventures");
    });
  };

  return (
    <form
      className="mt-10 grid gap-3 md:grid-cols-[1fr_220px_auto]"
      onSubmit={(e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        update({
          q: String(form.get("q") || ""),
          difficulty: String(form.get("difficulty") || ""),
        });
      }}
    >
      <label className="sr-only" htmlFor="adventure-q">
        Search adventures
      </label>
      <input
        id="adventure-q"
        name="q"
        defaultValue={q}
        placeholder={searchPlaceholder}
        className="border border-[var(--keepers-line)] bg-keepers-black px-4 py-3 text-keepers-ivory placeholder:text-keepers-stone"
      />
      <label className="sr-only" htmlFor="adventure-difficulty">
        Difficulty
      </label>
      <select
        id="adventure-difficulty"
        name="difficulty"
        defaultValue={difficulty}
        className="border border-[var(--keepers-line)] bg-keepers-black px-4 py-3 text-keepers-ivory"
      >
        {DIFFICULTIES.map((value) => (
          <option key={value || "all"} value={value}>
            {value ? value : allDifficultiesLabel}
          </option>
        ))}
      </select>
      <button
        type="submit"
        disabled={pending}
        className="bg-keepers-orange px-6 py-3 text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-keepers-black disabled:opacity-70"
      >
        {pending ? searchingLabel : filterLabel}
      </button>
    </form>
  );
};
