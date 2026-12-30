import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";

// 보여주기용 더미 값입니다. 실제 내용과 사진으로 나중에 교체하세요.
const profile = {
  name: "박승민",
  bio: "하이",
  imageSrc: "/profile-placeholder.svg",
};

const links = [
  {
    title: "GitHub",
    description: "코드와 프로젝트 저장소",
    url: "https://github.com/",
  },
  {
    title: "LinkedIn",
    description: "경력과 이력",
    url: "https://www.linkedin.com/",
  },
  {
    title: "Blog",
    description: "개발하며 배운 것들",
    url: "https://example.com/",
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-6 py-12 sm:py-16">
      <Profile {...profile} />
      <ul className="mt-10 flex flex-col gap-4">
        {links.map((link) => (
          <li key={link.title}>
            <LinkCard {...link} />
          </li>
        ))}
      </ul>
    </main>
  );
}
