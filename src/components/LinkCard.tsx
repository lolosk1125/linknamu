import type { IconType } from "react-icons";

type LinkCardProps = {
  title: string;
  icon: IconType;
  // 아이콘 색상용 Tailwind 클래스
  iconColor: string;
  url: string;
};

export default function LinkCard({ title, icon: Icon, iconColor, url }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="relative flex items-center justify-center rounded-3xl border border-white/70 bg-white/45 px-14 py-[18px] shadow-[0_8px_28px_-14px_rgba(110,72,48,0.35)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/60 hover:shadow-[0_14px_32px_-14px_rgba(110,72,48,0.42)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a184]/70 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[0_8px_28px_-14px_rgba(0,0,0,0.6)] dark:hover:bg-white/10"
    >
      {/* 아이콘은 왼쪽에 고정, 제목은 카드 정중앙 */}
      <Icon
        aria-hidden="true"
        className={`absolute left-6 h-5 w-5 shrink-0 ${iconColor}`}
      />
      <span className="text-[16px] font-semibold tracking-tight text-stone-800 dark:text-stone-100">
        {title}
      </span>
    </a>
  );
}
