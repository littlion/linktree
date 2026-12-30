import Image from "next/image";

type ProfileProps = {
  name: string;
  bio: string;
  image: string;
  imageFocus: { x: number; y: number; zoom: number };
};

/** 프로필 원의 지름(px). 아래 size-56과 같은 값입니다. */
const AVATAR_SIZE = 224;

export default function Profile({
  name,
  bio,
  image,
  imageFocus,
}: ProfileProps) {
  const imageWidth = Math.round(AVATAR_SIZE * imageFocus.zoom);

  return (
    <header className="flex flex-col items-center text-center">
      <div className="relative size-56 overflow-hidden rounded-full">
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
      </div>
      <h1 className="mt-5 text-2xl font-bold">{name}</h1>
      <p className="mt-2 text-muted">{bio}</p>
    </header>
  );
}
