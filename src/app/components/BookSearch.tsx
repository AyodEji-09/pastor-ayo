"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import BookCard from "@/app/components/ui/BookCard";
import { Input } from "@/components/ui/input";
import { books } from "@/lib/data";
import { slugify } from "@/lib/utils";

type Book = (typeof books)[number];

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim();

const searchableText = (book: Book) =>
  normalize(
    [book.title, book.description, "language" in book ? book.language : ""]
      .filter(Boolean)
      .join(" "),
  );

export default function BookSearch() {
  const [query, setQuery] = useState("");

  const indexed = useMemo(
    () => books.map((book, id) => ({ id, book, text: searchableText(book) })),
    [],
  );

  const filtered = useMemo(() => {
    const terms = normalize(query).split(" ").filter(Boolean);
    if (terms.length === 0) return indexed;
    return indexed.filter(({ text }) => terms.every((t) => text.includes(t)));
  }, [indexed, query]);

  return (
    <>
      <div className="mt-8 border-y bg-white">
        <div className="container mx-auto flex flex-col-reverse gap-2 px-4 py-3 md:flex-row md:items-center md:justify-between">
          <p className="text-muted-foreground text-sm" aria-live="polite">
            {query.trim() ? `${filtered.length} of ${books.length} books` : ""}
          </p>
          <div className="relative w-full md:w-72">
            <label htmlFor="book-search" className="sr-only">
              Search books
            </label>
            <Search
              aria-hidden="true"
              className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
            />
            <Input
              id="book-search"
              type="search"
              placeholder="Search books..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Escape" && setQuery("")}
              className="h-10 rounded-full pr-9 pl-9 [&::-webkit-search-cancel-button]:hidden"
              autoComplete="off"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-6 mb-4">
        {filtered.length > 0 ? (
          <div className="grid md:grid-cols-3 gap-4 place-items-center">
            {filtered.map(({ id, book }) => {
              const slug = slugify(book.title);
              return <BookCard key={id} book={book} slug={slug} />;
            })}
          </div>
        ) : (
          <div className="py-16 text-center">
            <p className="text-lg font-medium">
              No books match &ldquo;{query.trim()}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-primary mt-2 underline underline-offset-4"
            >
              Show all books
            </button>
          </div>
        )}
      </div>
    </>
  );
}
