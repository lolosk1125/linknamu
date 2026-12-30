import type { IconType } from "react-icons";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { SiNaver } from "react-icons/si";

export type LinkItem = {
  // 클릭 수를 저장할 때 쓰는 고유 키. 한 번 정하면 바꾸지 마세요(바꾸면 기존 클릭 수와 끊어집니다).
  id: string;
  title: string;
  icon: IconType;
  // 아이콘 색상용 Tailwind 클래스
  iconColor: string;
  url: string;
};

export const links: LinkItem[] = [
  {
    id: "linkedin",
    title: "LinkedIn",
    icon: FaLinkedin,
    iconColor: "text-[#0A66C2]",
    // TODO: 내 LinkedIn 프로필 주소로 교체
    url: "https://www.linkedin.com/",
  },
  {
    id: "github",
    title: "GitHub",
    icon: FaGithub,
    iconColor: "text-[#181717] dark:text-white",
    url: "https://github.com/lolosk1125",
  },
  {
    id: "instagram",
    title: "Instagram",
    icon: FaInstagram,
    iconColor: "text-[#E4405F]",
    url: "https://www.instagram.com/sminwavy/",
  },
  {
    id: "blog",
    title: "Blog",
    icon: SiNaver,
    iconColor: "text-[#03C75A]",
    url: "https://blog.naver.com/lolok1125",
  },
];

export const linkIds = links.map((link) => link.id);
