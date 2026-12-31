import type { SiteLink } from "@/data/site";
import LinkCard from "./LinkCard";

export default function LinkList({ links }: { links: SiteLink[] }) {
  return (
    <ul className="flex flex-col gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard {...link} />
        </li>
      ))}
    </ul>
  );
}
