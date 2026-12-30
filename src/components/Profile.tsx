import Image from "next/image";

type ProfileProps = {
  name: string;
  bio: string;
  imageSrc: string;
};

export default function Profile({ name, bio, imageSrc }: ProfileProps) {
  return (
    <section className="flex flex-col items-center text-center">
      {/* 흰 테두리 + 따뜻한 그림자로 사진이 살짝 떠 보이게 */}
      <div className="rounded-full bg-white/70 p-1.5 shadow-[0_18px_40px_-14px_rgba(150,80,40,0.45),0_4px_12px_-4px_rgba(150,80,40,0.2)] ring-1 ring-white/80 dark:bg-white/10 dark:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.7)] dark:ring-white/10">
        <Image
          src={imageSrc}
          alt={`${name} 프로필 사진`}
          width={128}
          height={128}
          priority
          className="h-28 w-28 rounded-full object-cover sm:h-32 sm:w-32"
        />
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight text-stone-800 dark:text-stone-100">
        {name}
      </h1>
      <p className="mt-2 text-[15px] leading-relaxed text-stone-500 dark:text-stone-400">
        {bio}
      </p>
    </section>
  );
}
