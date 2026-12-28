import type { Metadata } from "next";
import InstagramFeed from "./feed";

// The Instagram bio link. /ig?post=<id> opens directly on that post's story.
// noindex: the stories also live under /articles and /book, which should be the ones search finds.
export const metadata: Metadata = {
  title: "איזה מזל שבאת · מזל טוב סולומון",
  robots: { index: false, follow: true },
};

export default async function InstagramPage({ searchParams }: { searchParams: Promise<{ post?: string | string[] }> }) {
  const { post } = await searchParams;
  return <InstagramFeed initialPost={typeof post === "string" ? post : undefined} />;
}
