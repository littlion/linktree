"use client";

import type { SiteLink } from "@/data/site";

export default function LinkCard({ id, title, url }: SiteLink) {
  // sendBeacon은 페이지를 떠나도 전송되므로 링크 이동을 지연시키지 않습니다.
  const recordClick = () => {
    navigator.sendBeacon(`/api/clicks/${encodeURIComponent(id)}`);
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={recordClick}
      onAuxClick={(event) => {
        if (event.button === 1) recordClick();
      }}
      className="flex min-h-16 w-full items-center justify-center rounded-2xl border border-line bg-card px-5 py-4 text-center font-medium transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {title}
    </a>
  );
}
