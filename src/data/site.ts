export type SiteLink = {
  /** 클릭 수 집계에 쓰는 고유 키. 바꾸면 집계가 새로 시작됩니다. */
  id: string;
  title: string;
  url: string;
};

export const profile = {
  name: "김광호",
  bio: "Project Manager : 요즘에는 AI 개발에 관심 있음",
  image: "/Xmas_261220.jpg",
  /** 사진에서 보여 줄 부분. x, y는 원의 중심이 될 위치(%), zoom은 확대 배율입니다. */
  imageFocus: { x: 41, y: 55, zoom: 1.3 },
};

export const links: SiteLink[] = [
  { id: "github", title: "🐙 GitHub", url: "https://github.com/littlion" },
  { id: "blog", title: "✍️ 블로그", url: "https://blog.naver.com/littlion" },
  { id: "email", title: "📬 이메일", url: "mailto:khk_reader@gmail.com" },
  { id: "sns", title: "⛳️ SNS", url: "https://www.facebook.com/kwangho.kim/" },
];
