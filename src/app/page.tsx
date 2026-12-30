import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import { FaGithub, FaInstagram } from "react-icons/fa";
import { SiNaver } from "react-icons/si";

// 보여주기용 더미 값입니다. 실제 내용과 사진으로 나중에 교체하세요.
const profile = {
  name: "박승민",
  bio: "하이",
  imageSrc: "/profile.png.JPG",
};

const links = [
  {
    title: "GitHub",
    icon: FaGithub,
    iconColor: "text-[#181717] dark:text-white",
    url: "https://github.com/lolosk1125",
  },
  {
    title: "Instagram",
    icon: FaInstagram,
    iconColor: "text-[#E4405F]",
    url: "https://www.instagram.com/sminwavy/",
  },
  {
    title: "Blog",
    icon: SiNaver,
    iconColor: "text-[#03C75A]",
    url: "https://blog.naver.com/lolok1125",
  },
];

export default function Home() {
  return (
    <>
      {/* 배경 장식: 유리 카드 뒤로 은은하게 비치는 따뜻한 빛 번짐 */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-24 top-[-6rem] h-72 w-72 rounded-full bg-[#f1dcc6] opacity-70 blur-3xl dark:bg-[#5a3a28] dark:opacity-30" />
        <div className="absolute -right-20 top-1/3 h-80 w-80 rounded-full bg-[#ecd0c8] opacity-60 blur-3xl dark:bg-[#4d2e2a] dark:opacity-25" />
        <div className="absolute bottom-[-8rem] left-1/4 h-72 w-72 rounded-full bg-[#efe1c4] opacity-60 blur-3xl dark:bg-[#4a3a26] dark:opacity-25" />
      </div>

      <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-7 pb-16 pt-20 sm:px-8 sm:pt-28">
        <Profile {...profile} />
        <ul className="mt-12 flex flex-col gap-4 sm:gap-5">
          {links.map((link) => (
            <li key={link.title}>
              <LinkCard {...link} />
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
