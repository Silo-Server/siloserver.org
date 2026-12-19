import { getCollection, type CollectionEntry } from "astro:content";

export type NewsEntry = CollectionEntry<"news">;

export async function getPublishedNews(): Promise<NewsEntry[]> {
  const posts = await getCollection("news", ({ data }) => !data.draft);
  return posts.sort((a, b) => {
    const diff = b.data.date.valueOf() - a.data.date.valueOf();
    return diff !== 0 ? diff : a.id.localeCompare(b.id);
  });
}

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

export function formatNewsDate(date: Date): string {
  return dateFormatter.format(date);
}

export function toIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
