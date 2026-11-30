import { getChatGPTUser, chatGPTSignInPath, type ChatGPTUser } from "@/app/chatgpt-auth";
import { redirect } from "next/navigation";
import { isCloudflareDeploy } from "@/lib/cloudflare-access";

const OWNER_EMAIL = "mazisolomon@gmail.com";

export function isArticleAdmin(user: ChatGPTUser | null): boolean {
  if (process.env.NODE_ENV !== "production") return true;
  return user?.email.toLowerCase() === OWNER_EMAIL;
}

export async function requireArticleAdmin(returnTo: string): Promise<ChatGPTUser> {
  const user = await getChatGPTUser();

  // On Cloudflare, sign-in happens in Cloudflare Access before the request arrives.
  if (!user && isCloudflareDeploy()) redirect("/");

  if (!user && process.env.NODE_ENV === "production") {
    redirect(chatGPTSignInPath(returnTo));
  }

  if (!isArticleAdmin(user)) redirect("/");

  return user ?? {
    userId: "local-preview",
    email: OWNER_EMAIL,
    fullName: "מזי",
    displayName: "מזי",
  };
}
