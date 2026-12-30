export type SiteLink = {
  /** 클릭 수 집계에 쓰는 고유 키. 바꾸면 집계가 새로 시작됩니다. */
  id: string;
  title: string;
  url: string;
};

export const profile = {
  name: "김광호",
  bio: "두 아이의 아빠",
  image: "/profile.svg",
  /** 사진에서 보여 줄 부분. x, y는 원의 중심이 될 위치(%), zoom은 확대 배율입니다. */
  imageFocus: { x: 50, y: 50, zoom: 1 },
};

// TODO: 실제 주소로 바꿔 주세요.
export const links: SiteLink[] = [
  { id: "blog", title: "블로그", url: "https://blog.naver.com/littlion" },
  { id: "instagram", title: "인스타그램", url: "https://www.instagram.com/khkim67/" },
  { id: "github", title: "GitHub", url: "https://github.com/" },
];
