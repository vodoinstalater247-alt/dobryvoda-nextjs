import { requireAdmin } from "@/lib/admin";
import Editor from "./Editor";

export default async function NewArticlePage() {
  await requireAdmin();
  return <main className="min-h-screen bg-background p-6 text-foreground md:p-10"><Editor /></main>;
}
