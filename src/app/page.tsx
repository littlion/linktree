import LinkList from "@/components/LinkList";
import Profile from "@/components/Profile";
import { links, profile } from "@/data/site";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center gap-12 px-7 py-16">
      <Profile {...profile} />
      <LinkList links={links} />
    </main>
  );
}
