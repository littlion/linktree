import Image from "next/image";

type ProfileProps = {
  name: string;
  bio: string;
  image: string;
  imageFocus: { x: number; y: number; zoom: number };
};

/** 프로필 원의 지름(px). 아래 size-40과 같은 값입니다. */
const AVATAR_SIZE = 160;

export default function Profile({
  name,
  bio,
  image,
  imageFocus,
}: ProfileProps) {
  const imageWidth = Math.round(AVATAR_SIZE * imageFocus.zoom);

  return (
    <header className="flex flex-col items-center text-center">
      <div className="rounded-full bg-white/70 p-1.5 shadow-avatar">
        <div className="relative size-40 overflow-hidden rounded-full">
          <Image
            src={image}
            alt={`${name} 프로필 사진`}
            width={imageWidth}
            height={imageWidth}
            loading="eager"
            unoptimized={image.endsWith(".svg")}
            className="absolute top-1/2 left-1/2 max-w-none"
            style={{
              width: `${imageFocus.zoom * 100}%`,
              height: "auto",
              transform: `translate(-${imageFocus.x}%, -${imageFocus.y}%)`,
            }}
          />
          {/* 사진 가장자리에 빛과 그림자를 얹어 입체감을 줍니다. */}
          <div className="absolute inset-0 rounded-full shadow-[inset_0_2px_6px_rgb(255_255_255/0.45),inset_0_-8px_16px_rgb(60_30_15/0.22)]" />
        </div>
      </div>
      <h1 className="mt-7 text-[1.75rem] leading-tight font-bold tracking-tight">{name}</h1>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-balance break-keep text-muted">{bio}</p>
    </header>
  );
}
